import type { TutorialStep } from './types'

export const steps: TutorialStep[] = [
  {
    title: 'Write down what you know',
    description: `<p>You are building the checkout of a plant shop. You know how to add up a cart. Tax and shipping are somebody else's decision, and they have not made it yet.</p>
<p>So you leave comments. With the <code>Holey</code> package installed, the compiler reports each of them as a <strong>warning</strong>.</p>`,
    code: `public static Receipt Checkout(Cart cart)
{
    // TODO: validate the cart
    var subtotal = cart.Items.Sum(item => item.Price);
    // TODO: add tax
    // TODO: add shipping
    return new Receipt(subtotal);
}`,
    diagnostics: [
      { line: 3, severity: 'warning', message: 'HOLEY0308 Unaddressed todo comment: validate the cart' },
      { line: 5, severity: 'warning', message: 'HOLEY0308 Unaddressed todo comment: add tax' },
      { line: 6, severity: 'warning', message: 'HOLEY0308 Unaddressed todo comment: add shipping' },
    ],
    outputLabel: 'dotnet build',
    output: `Checkout.cs(3,12): warning HOLEY0308: Unaddressed todo comment: validate the cart
Checkout.cs(5,12): warning HOLEY0308: Unaddressed todo comment: add tax
Checkout.cs(6,12): warning HOLEY0308: Unaddressed todo comment: add shipping`,
  },
  {
    title: 'Tag what can wait',
    description: `<p>Validation is a good idea, but not today. Use the code fix <em>Tag as [Idea]</em>, or type the tag yourself.</p>
<p>The comment is now a <strong>hole comment</strong>. It is reported as information: visible in the error list of your IDE, silent in the build output.</p>`,
    code: `public static Receipt Checkout(Cart cart)
{
    // TODO [Idea]: validate the cart
    var subtotal = cart.Items.Sum(item => item.Price);
    // TODO: add tax
    // TODO: add shipping
    return new Receipt(subtotal);
}`,
    diagnostics: [
      { line: 3, severity: 'info', message: 'HOLEY0307 [Idea] validate the cart' },
      { line: 5, severity: 'warning', message: 'HOLEY0308 Unaddressed todo comment: add tax' },
      { line: 6, severity: 'warning', message: 'HOLEY0308 Unaddressed todo comment: add shipping' },
    ],
    outputLabel: 'dotnet build',
    output: `Checkout.cs(5,12): warning HOLEY0308: Unaddressed todo comment: add tax
Checkout.cs(6,12): warning HOLEY0308: Unaddressed todo comment: add shipping`,
    quiz: {
      question: 'Which comment does Holey still treat as a plain todo comment?',
      options: [
        { label: '// TODO [Refactor]: split this method', feedback: 'The tag makes it a hole comment.' },
        { label: '// TODO: split this method', correct: true, feedback: 'No tag, so nobody has decided how to handle it: a warning.' },
        { label: '// this is not a TODO', feedback: 'The keyword is not the first word, so this is no hole at all.' },
      ],
    },
  },
  {
    title: 'Make a hole that runs',
    description: `<p>The total is wrong without tax, and the rest of the shop needs a total. Replace the comment with <code>Hole.Todo</code>: a description and a stand-in value.</p>
<p>The program runs with 20 % tax and reports the hole whenever it gets there. The analyzer shows the type the hole provides: <code>decimal</code>.</p>`,
    code: `public static Receipt Checkout(Cart cart)
{
    // TODO [Idea]: validate the cart
    var subtotal = cart.Items.Sum(item => item.Price);
    var taxRate = Hole.Todo("read the tax rate for the customer's country", 0.2m);
    // TODO: add shipping
    return new Receipt(subtotal * (1 + taxRate));
}`,
    diagnostics: [
      { line: 3, severity: 'info', message: 'HOLEY0307 [Idea] validate the cart' },
      { line: 5, severity: 'info', message: "HOLEY0206 ◌ read the tax rate for the customer's country : decimal" },
      { line: 6, severity: 'warning', message: 'HOLEY0308 Unaddressed todo comment: add shipping' },
    ],
    outputLabel: 'dotnet build',
    output: `Checkout.cs(6,12): warning HOLEY0308: Unaddressed todo comment: add shipping`,
  },
  {
    title: 'Mark what must not run silently',
    description: `<p>Shipping is different: there is no sensible stand-in, and an order without shipping costs must never go through.</p>
<p>C# already has a way to say that, and your IDE generates it: <code>NotImplementedException</code>. Holey reports every one of them as a warning.</p>`,
    code: `public static Receipt Checkout(Cart cart)
{
    // TODO [Idea]: validate the cart
    var subtotal = cart.Items.Sum(item => item.Price);
    var taxRate = Hole.Todo("read the tax rate for the customer's country", 0.2m);
    throw new NotImplementedException("calculate shipping for the chosen carrier");
}`,
    diagnostics: [
      { line: 3, severity: 'info', message: 'HOLEY0307 [Idea] validate the cart' },
      { line: 5, severity: 'info', message: "HOLEY0206 ◌ read the tax rate for the customer's country : decimal" },
      { line: 6, severity: 'warning', message: 'HOLEY0501 Not implemented: calculate shipping for the chosen carrier' },
    ],
    outputLabel: 'dotnet build',
    output: `Checkout.cs(6,5): warning HOLEY0501: Not implemented: calculate shipping for the chosen carrier`,
    quiz: {
      question: 'When do you throw NotImplementedException instead of writing Hole.Todo?',
      options: [
        { label: 'When the program should keep running with a stand-in', feedback: 'That is Hole.Todo with a temporary implementation.' },
        { label: 'When reaching this place without a real implementation would be wrong', correct: true, feedback: 'A missing implementation fails loudly instead of continuing with a guess.' },
        { label: 'When the note is only for me', feedback: 'That is a comment, tagged if you know what kind of note it is.' },
      ],
    },
  },
  {
    title: 'Let a person fill the hole',
    show: 'output',
    description: `<p>You want to show the checkout to the shop owner today. Let the hole <em>ask</em>. With <code>Holey.Sidecar</code>, <code>Choose</code> pauses the program and offers the options in the Sidecar, a web app that connects to your program.</p>
<p>Now you can try both carriers without touching the code, and find out together what should happen.</p>`,
    code: `public static Receipt Checkout(Cart cart)
{
    // TODO [Idea]: validate the cart
    var subtotal = cart.Items.Sum(item => item.Price);
    var taxRate = Hole.Todo("read the tax rate for the customer's country", 0.2m);
    var carrier = Hole.Todo("let the customer pick a carrier", hole => hole.Choose("Which carrier?", Carriers));
    var shipping = Hole.Todo("calculate shipping for the chosen carrier", () => carrier == "bike courier" ? 3.5m : 4.9m);
    return new Receipt(subtotal * (1 + taxRate) + shipping);
}`,
    diagnostics: [
      { line: 3, severity: 'info', message: 'HOLEY0307 [Idea] validate the cart' },
      { line: 5, severity: 'info', message: "HOLEY0206 ◌ read the tax rate for the customer's country : decimal" },
      { line: 6, severity: 'info', message: 'HOLEY0206 ◌ let the customer pick a carrier : string' },
      { line: 7, severity: 'info', message: 'HOLEY0206 ◌ calculate shipping for the chosen carrier : decimal' },
    ],
    outputLabel: 'dotnet run',
    output: `Sidecar: https://sidecar.holey.dev/?connection=ws%3A%2F%2Flocalhost%3A9696%2Fsidecar

(the program waits until somebody picks a carrier in the Sidecar)`,
  },
  {
    title: 'Try to release it',
    show: 'output',
    description: `<p>The prototype builds without a single warning. That must not mean it ships. In a release build every hole is a <strong>warning</strong>.</p>
<p>Add <code>TreatWarningsAsErrors</code> to your release configuration, and holes cannot reach production by accident.</p>`,
    code: `public static Receipt Checkout(Cart cart)
{
    // TODO [Idea]: validate the cart
    var subtotal = cart.Items.Sum(item => item.Price);
    var taxRate = Hole.Todo("read the tax rate for the customer's country", 0.2m);
    var carrier = Hole.Todo("let the customer pick a carrier", hole => hole.Choose("Which carrier?", Carriers));
    var shipping = Hole.Todo("calculate shipping for the chosen carrier", () => carrier == "bike courier" ? 3.5m : 4.9m);
    return new Receipt(subtotal * (1 + taxRate) + shipping);
}`,
    diagnostics: [
      { line: 3, severity: 'warning', message: 'HOLEY0307 [Idea] validate the cart' },
      { line: 5, severity: 'warning', message: "HOLEY0206 ◌ read the tax rate for the customer's country : decimal" },
      { line: 6, severity: 'warning', message: 'HOLEY0206 ◌ let the customer pick a carrier : string' },
      { line: 7, severity: 'warning', message: 'HOLEY0206 ◌ calculate shipping for the chosen carrier : decimal' },
    ],
    outputLabel: 'dotnet build -c Release',
    output: `Checkout.cs(3,12): warning HOLEY0307: [Idea] validate the cart
Checkout.cs(5,19): warning HOLEY0206: ◌ read the tax rate for the customer's country : decimal
Checkout.cs(6,19): warning HOLEY0206: ◌ let the customer pick a carrier : string
Checkout.cs(7,20): warning HOLEY0206: ◌ calculate shipping for the chosen carrier : decimal`,
  },
  {
    title: 'Fill the holes',
    description: `<p>The decisions are made: tax comes from the configuration, the carrier from the order, and validation happens before checkout.</p>
<p>Use the code fix <em>Fill hole with its temporary implementation</em> where the stand-in was right, and write the rest. The release build is clean.</p>`,
    code: `public static Receipt Checkout(ValidCart cart, ShopConfig config, Carrier carrier)
{
    var subtotal = cart.Items.Sum(item => item.Price);
    var shipping = subtotal >= config.FreeShippingFrom ? 0m : Shipping.For(carrier);
    return new Receipt(subtotal * (1 + config.TaxRate) + shipping);
}`,
    diagnostics: [],
    outputLabel: 'dotnet build -c Release',
    output: `Build succeeded.
    0 Warning(s)
    0 Error(s)`,
  },
]

/** The program of the playground: compiled and run in the browser. */
export const playground = `using Holey;

// TODO: load the cart of the customer
var cart = new[] { new Item("Monstera deliciosa", 32m), new Item("Clay pot", 12.5m) };

Hole.Todo("validate the cart");

var subtotal = cart.Sum(item => item.Price);
var taxRate = Hole.Todo("read the tax rate for the customer's country", 0.2m);
var shipping = await Hole.Todo("ask the carrier for the price", Task.FromResult(4.9m));

Console.WriteLine($"Total: {subtotal * (1 + taxRate) + shipping:0.00}");

// TODO [Idea]: offer a refund in store credit
Console.WriteLine($"Refund: {Refund(cart[0])}");

static decimal Refund(Item item) =>
    throw new NotImplementedException("calculate the refund for a returned order");

record Item(string Name, decimal Price);
`
