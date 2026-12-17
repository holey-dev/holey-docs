using System.Collections.Immutable;
using System.Diagnostics.CodeAnalysis;
using System.Reflection;
using System.Runtime.InteropServices.JavaScript;
using System.Text;
using System.Text.Json;
using Basic.Reference.Assemblies;
using Holey;
using Holey.Analyzers;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.Diagnostics;

// The runtime needs an entry point; everything happens in Playground.Run.
return;

/// <summary>Compiles C# with the Holey analyzers and source generator, and runs it.</summary>
public static partial class Playground
{
	private const string FileName = "Checkout.cs";

	private static readonly Lazy<ImmutableArray<MetadataReference>> References = new(() =>
	{
		using var holey = typeof(Playground).Assembly.GetManifestResourceStream("Holey.dll")!;
		return Net100.References.All.Cast<MetadataReference>().Append(MetadataReference.CreateFromStream(holey)).ToImmutableArray();
	});

	/// <summary>Returns JSON: <c>{ holes, errors, isBuilt, output, events, failure }</c>.</summary>
	[JSExport]
	public static async Task<string> Run(string code, bool isRelease)
	{
		var result = new Result();
		try
		{
			await Build(code, isRelease, result);
		}
		catch (Exception exception)
		{
			result.Failure = $"The playground itself failed: {exception}";
		}
		return JsonSerializer.Serialize(result, Json.Default.Result);
	}

	private static async Task Build(string code, bool isRelease, Result result)
	{
		var parseOptions = new CSharpParseOptions(LanguageVersion.Latest);
		var tree = CSharpSyntaxTree.ParseText(code, parseOptions, FileName, Encoding.UTF8);
		var usings = CSharpSyntaxTree.ParseText(
			"global using System; global using System.Collections.Generic; global using System.Linq; global using System.Threading.Tasks;",
			parseOptions,
			"GlobalUsings.cs",
			Encoding.UTF8
		);
		Compilation compilation = CSharpCompilation.Create(
			"Playground" + Guid.NewGuid().ToString("N"),
			new[] { tree, usings },
			References.Value,
			new CSharpCompilationOptions(
				OutputKind.ConsoleApplication,
				optimizationLevel: isRelease ? OptimizationLevel.Release : OptimizationLevel.Debug,
				nullableContextOptions: NullableContextOptions.Enable,
				concurrentBuild: false
			)
		);

		var config = new Config(isRelease ? "release" : "development");
		CSharpGeneratorDriver
			.Create(new[] { new HoleGenerator().AsSourceGenerator() }, parseOptions: parseOptions, optionsProvider: config)
			.RunGeneratorsAndUpdateCompilation(compilation, out compilation, out _);

		var analyzed = compilation.WithAnalyzers(
			ImmutableArray.Create<DiagnosticAnalyzer>(new HoleAnalyzer()),
			new CompilationWithAnalyzersOptions(
				new AnalyzerOptions(ImmutableArray<AdditionalText>.Empty, config),
				onAnalyzerException: null,
				concurrentAnalysis: false,
				logAnalyzerExecutionTime: false
			)
		);
		var holes = await analyzed.GetAnalyzerDiagnosticsAsync();
		result.Holes = holes.Where(InTheFile).OrderBy(d => d.Location.SourceSpan.Start).Select(Row).ToList();

		using var assembly = new MemoryStream();
		var emitted = compilation.Emit(assembly);
		result.Errors = emitted.Diagnostics.Where(d => d.Severity == DiagnosticSeverity.Error).Select(Row).ToList();
		if (result.Errors.Count > 0)
			return;

		// A release treats warnings as errors: a program with holes is not built (HP9).
		if (isRelease && result.Holes.Any(hole => hole.Severity != "info"))
			return;

		result.IsBuilt = true;
		await Execute(assembly.ToArray(), result);
	}

	[UnconditionalSuppressMessage("Trimming", "IL2026", Justification = "The compiled program is loaded on purpose.")]
	private static async Task Execute(byte[] assembly, Result result)
	{
		var output = new StringWriter();
		var before = Console.Out;
		Holes.Reset();
		Holes.UseReporting(reporter =>
			reporter.On(e =>
			{
				var value = e.Kind is HoleEventKind.ProvideHappened or HoleEventKind.AsyncProvideCompleted ? $" → {Show(e.Value)}" : "";
				var line = $"{e.Kind}: {e.Information.Description}{value}";
				result.Events.Add(line);
				output.WriteLine($"◌ {line}");
			})
		);
		Console.SetOut(output);
		try
		{
			var entry = Assembly.Load(assembly).EntryPoint!;
			var returned = entry.Invoke(null, entry.GetParameters().Length == 0 ? null : new object[] { Array.Empty<string>() });
			if (returned is Task task)
				await task;
		}
		catch (Exception exception)
		{
			var inner = exception is TargetInvocationException { InnerException: { } cause } ? cause : exception;
			result.Failure = inner is NotImplementedException
				? $"Stopped at a missing implementation: {inner.Message}"
				: $"{inner.GetType().Name}: {inner.Message}";
		}
		finally
		{
			Console.SetOut(before);
			Holes.Reset();
			result.Output = output.ToString();
		}
	}

	private static string Show(object? value) =>
		value switch
		{
			null => "null",
			string text => $"\"{text}\"",
			IFormattable number => number.ToString(null, System.Globalization.CultureInfo.InvariantCulture),
			_ => value.ToString() ?? "",
		};

	private static bool InTheFile(Diagnostic diagnostic) => diagnostic.Location.GetLineSpan().Path == FileName;

	private static Row Row(Diagnostic diagnostic)
	{
		var span = diagnostic.Location.GetLineSpan();
		return new Row(
			diagnostic.Id,
			diagnostic.Severity.ToString().ToLowerInvariant(),
			diagnostic.GetMessage(System.Globalization.CultureInfo.InvariantCulture),
			span.StartLinePosition.Line + 1,
			span.StartLinePosition.Character + 1
		);
	}

	/// <summary>What an .editorconfig would say: the mode Holey works in.</summary>
	private sealed class Config(string mode) : AnalyzerConfigOptionsProvider
	{
		private readonly Options options = new(mode);

		public override AnalyzerConfigOptions GlobalOptions => options;

		public override AnalyzerConfigOptions GetOptions(SyntaxTree tree) => options;

		public override AnalyzerConfigOptions GetOptions(AdditionalText textFile) => options;

		private sealed class Options(string mode) : AnalyzerConfigOptions
		{
			public override bool TryGetValue(string key, [NotNullWhen(true)] out string? value)
			{
				value = key == "holey.mode" ? mode : null;
				return value is not null;
			}
		}
	}
}

public sealed record Row(string Id, string Severity, string Message, int Line, int Column);

public sealed class Result
{
	public List<Row> Holes { get; set; } = new();
	public List<Row> Errors { get; set; } = new();
	public bool IsBuilt { get; set; }
	public string Output { get; set; } = "";
	public List<string> Events { get; set; } = new();
	public string? Failure { get; set; }
}

[System.Text.Json.Serialization.JsonSourceGenerationOptions(PropertyNamingPolicy = System.Text.Json.Serialization.JsonKnownNamingPolicy.CamelCase)]
[System.Text.Json.Serialization.JsonSerializable(typeof(Result))]
internal sealed partial class Json : System.Text.Json.Serialization.JsonSerializerContext;
