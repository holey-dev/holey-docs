// Line icons drawn for this site: one visual language, no brand marks.
const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
import { agentIcons, brandIcons } from './brand-icons'

const agent = (id: string) => [...agentIcons, ...brandIcons].find((one) => one.id === id)!
// The official logos, from the Simple Icons set (simpleicons.org, CC0).
const brand = (color: string, path: string) =>
  `<svg viewBox="0 0 24 24" fill="${color}" aria-hidden="true"><path d="${path}"/></svg>`
const letters = (text: string, size = 8.5) =>
  `<text x="12" y="15.2" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="${size}" font-weight="700" fill="currentColor" stroke="none">${text}</text>`

// What Holey reports for each example in development: position, kind and
// description as the checklist prints them. `mark` is the text that gets the
// squiggle; it defaults to the quoted description.
const KINDS = {
  todo: { code: 'HOLEY0308', level: 'warning', label: 'todo comment' },
  comment: { code: 'HOLEY0307', level: 'info', label: 'hole comment' },
  hole: { code: 'HOLEY0206', level: 'info', label: 'hole' },
  missing: { code: 'HOLEY0501', level: 'warning', label: 'missing' },
} as const
const found = (at: string, kind: keyof typeof KINDS, text: string, mark = `"${text}"`) => ({
  at,
  kind,
  text,
  mark,
  ...KINDS[kind],
})

export const technologies = [
  {
    id: 'typescript',
    cluster: 'languages web',
    x: 38,
    y: 37,
    name: 'TypeScript',
    detail: 'npm',
    state: 'Live',
    icon: brand('#3178C6', 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z'),
    lang: 'typescript',
    file: 'checkout.ts',
    install: 'npm install holey',
    href: '/learn/typescript/',
    cta: 'Open the tutorial and playground',
    holes: [
      found('4:3', 'hole', 'validate the cart'),
      found('7:19', 'hole', "read the tax rate for the customer's country"),
      found('9:25', 'hole', 'let the customer pick a carrier'),
      found('13:20', 'hole', 'calculate shipping for the chosen carrier'),
      found('21:10', 'missing', 'calculate the refund for a returned order'),
    ],
    code: `import { hole, todo, choose } from "holey";

export async function checkout(cart: Cart): Promise<Receipt> {
  hole("validate the cart");

  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);

  const carrier = await hole(
    "let the customer pick a carrier",
    choose(["bike courier", "parcel service"]),
  );
  const shipping = hole("calculate shipping for the chosen carrier", () =>
    carrier === "bike courier" ? 3.5 : 4.9,
  );

  return { total: subtotal * (1 + taxRate) + shipping };
}

export function refund(order: Order): number {
  return todo("calculate the refund for a returned order");
}`,
  },
  {
    id: 'javascript',
    cluster: 'languages web',
    x: 58,
    y: 50,
    name: 'JavaScript',
    detail: 'ECMAScript',
    state: 'Live',
    icon: brand('#F7DF1E', 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z'),
    lang: 'javascript',
    file: 'checkout.js',
    install: 'npm install holey',
    href: '/learn/typescript/#try-it-yourself',
    cta: 'Open the playground',
    holes: [
      found('5:3', 'hole', 'validate the cart'),
      found('8:19', 'hole', "read the tax rate for the customer's country"),
      found('10:25', 'hole', 'get the weather from a weather service'),
      found('14:20', 'hole', 'calculate shipping for the weather'),
      found('21:34', 'missing', 'calculate the refund for a returned order'),
    ],
    code: `import { hole, todo, prompt } from "holey";

/** @param {Cart} cart */
export async function checkout(cart) {
  hole("validate the cart");

  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const taxRate = hole("read the tax rate for the customer's country", 0.2);

  const weather = await hole(
    "get the weather from a weather service",
    prompt({ type: "string", enum: ["sunny", "rainy"] }),
  );
  const shipping = hole("calculate shipping for the weather", () =>
    weather === "rainy" ? 4.9 : 3.5,
  );

  return { total: subtotal * (1 + taxRate) + shipping };
}

export const refund = (order) => todo("calculate the refund for a returned order");`,
  },
  {
    id: 'csharp',
    cluster: 'languages',
    x: 18,
    y: 24,
    name: 'C#',
    detail: '.NET',
    state: '',
    icon: brand('#512BD4', 'M1.194 7.543v8.913c0 1.103.588 2.122 1.544 2.674l7.718 4.456a3.086 3.086 0 0 0 3.088 0l7.718-4.456a3.087 3.087 0 0 0 1.544-2.674V7.543a3.084 3.084 0 0 0-1.544-2.673L13.544.414a3.086 3.086 0 0 0-3.088 0L2.738 4.87a3.085 3.085 0 0 0-1.544 2.673Zm5.403 2.914v3.087a.77.77 0 0 0 .772.772.773.773 0 0 0 .772-.772.773.773 0 0 1 1.317-.546.775.775 0 0 1 .226.546 2.314 2.314 0 1 1-4.631 0v-3.087c0-.615.244-1.203.679-1.637a2.312 2.312 0 0 1 3.274 0c.434.434.678 1.023.678 1.637a.769.769 0 0 1-.226.545.767.767 0 0 1-1.091 0 .77.77 0 0 1-.226-.545.77.77 0 0 0-.772-.772.771.771 0 0 0-.772.772Zm12.35 3.087a.77.77 0 0 1-.772.772h-.772v.772a.773.773 0 0 1-1.544 0v-.772h-1.544v.772a.773.773 0 0 1-1.317.546.775.775 0 0 1-.226-.546v-.772H12a.771.771 0 1 1 0-1.544h.772v-1.543H12a.77.77 0 1 1 0-1.544h.772v-.772a.773.773 0 0 1 1.317-.546.775.775 0 0 1 .226.546v.772h1.544v-.772a.773.773 0 0 1 1.544 0v.772h.772a.772.772 0 0 1 0 1.544h-.772v1.543h.772a.776.776 0 0 1 .772.772Zm-3.088-2.315h-1.544v1.543h1.544v-1.543Z'),
    lang: 'csharp',
    file: 'Checkout.cs',
    install: 'dotnet add package Holey',
    href: '/learn/csharp/',
    cta: 'Open the tutorial',
    holes: [
      found('6:5', 'hole', 'validate the cart'),
      found('9:19', 'hole', "read the tax rate for the customer's country"),
      found('11:19', 'hole', 'let the customer pick a carrier'),
      found('14:20', 'hole', 'calculate shipping for the chosen carrier'),
      found('22:5', 'missing', 'calculate the refund for a returned order'),
    ],
    code: `using Holey;
using Holey.Sidecar;

public static Receipt Checkout(Cart cart)
{
    Hole.Todo("validate the cart");

    var subtotal = cart.Items.Sum(item => item.Price);
    var taxRate = Hole.Todo("read the tax rate for the customer's country", 0.2m);

    var carrier = Hole.Todo(
        "let the customer pick a carrier",
        hole => hole.Choose("Which carrier?", Carriers));
    var shipping = Hole.Todo(
        "calculate shipping for the chosen carrier",
        () => carrier == "bike courier" ? 3.5m : 4.9m);

    return new Receipt(subtotal * (1 + taxRate) + shipping);
}

public static decimal Refund(Order order) =>
    throw new NotImplementedException("calculate the refund for a returned order");`,
  },
  {
    id: 'ruby',
    cluster: 'languages',
    x: 27,
    y: 11,
    name: 'Ruby',
    detail: 'RubyGems',
    state: 'New',
    icon: brand('#CC342D', 'M20.156.083c3.033.525 3.893 2.598 3.829 4.77L24 4.822 22.635 22.71 4.89 23.926h.016C3.433 23.864.15 23.729 0 19.139l1.645-3 2.819 6.586.503 1.172 2.805-9.144-.03.007.016-.03 9.255 2.956-1.396-5.431-.99-3.9 8.82-.569-.615-.51L16.5 2.114 20.159.073l-.003.01zM0 19.089zM5.13 5.073c3.561-3.533 8.157-5.621 9.922-3.84 1.762 1.777-.105 6.105-3.673 9.636-3.563 3.532-8.103 5.734-9.864 3.957-1.766-1.777.045-6.217 3.612-9.75l.003-.003z'),
    lang: 'ruby',
    file: 'checkout.rb',
    install: 'bundle add holey',
    href: '/learn/ruby/',
    cta: 'Open the tutorial',
    holes: [
      found('4:3', 'hole', 'validate the cart'),
      found('7:14', 'hole', "read the tax rate for the customer's country"),
      found('9:13', 'hole', 'let the customer pick a carrier'),
      found('12:14', 'hole', 'calculate shipping for the chosen carrier'),
      found('19:21', 'missing', 'calculate the refund for a returned order'),
    ],
    code: `require "holey"

def checkout(cart)
  hole "validate the cart"

  subtotal = cart.sum { |item| item[:price] }
  tax_rate = hole "read the tax rate for the customer's country", 0.2

  carrier = hole("let the customer pick a carrier") do |h|
    h.choose(["bike courier", "parcel service"])
  end
  shipping = hole("calculate shipping for the chosen carrier") do
    carrier == "bike courier" ? 3.5 : 4.9
  end

  { total: subtotal * (1 + tax_rate) + shipping }
end

def refund(order) = todo "calculate the refund for a returned order"`,
  },
  {
    id: 'rust',
    cluster: 'languages',
    x: 14,
    y: 50,
    name: 'Rust',
    detail: 'crates.io',
    state: '',
    icon: brand(agent('rust').color, agent('rust').path),
    lang: 'rust',
    file: 'checkout.rs',
    install: 'cargo add holey',
    href: '/learn/rust/',
    cta: 'Open the tutorial',
    holes: [
      found('3:4', 'comment', 'validate the cart', 'TODO [Idea]: validate the cart'),
      found('7:20', 'hole', "read the tax rate for the customer's country"),
      found('9:20', 'hole', 'calculate shipping for the chosen carrier'),
      found('11:15', 'hole', 'add the surcharge for bulky items'),
      found('18:5', 'missing', 'calculate the refund for a returned order'),
    ],
    code: `use holey::hole;

// TODO [Idea]: validate the cart

pub fn checkout(cart: &[Item]) -> f64 {
    let subtotal: f64 = cart.iter().map(|item| item.price).sum();
    let tax_rate = hole!("read the tax rate for the customer's country", 0.2);

    let shipping = hole!(
        "calculate shipping for the chosen carrier",
        4.9 + hole!("add the surcharge for bulky items", 0.0)
    );

    subtotal * (1.0 + tax_rate) + shipping
}

pub fn refund(order: &Order) -> f64 {
    todo!("calculate the refund for a returned order")
}`,
  },
  {
    id: 'html',
    cluster: 'web',
    x: 50,
    y: 65,
    name: 'HTML',
    detail: 'custom element',
    state: 'Live',
    icon: brand('#E34F26', 'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z'),
    lang: 'html',
    file: 'index.html',
    install: 'npm install @holey/html',
    href: '/learn/html/',
    cta: 'Open the tutorial and playground',
    holes: [
      found('3:6', 'todo', 'add a photo of the plant', 'TODO: add a photo of the plant'),
      found('4:6', 'comment', 'show related plants', 'TODO [Idea]: show related plants'),
      found('6:1', 'hole', 'price table from the billing service'),
      found('13:1', 'hole', 'customer reviews'),
      found('15:1', 'missing', 'payment form'),
    ],
    code: `<h1>Monstera deliciosa</h1>

<!-- TODO: add a photo of the plant -->
<!-- TODO [Idea]: show related plants -->

<holey-hole description="price table from the billing service" tag="Billing">
  <table>
    <tr><th>Size</th><th>Price</th></tr>
    <tr><td>Small</td><td>32 €</td></tr>
  </table>
</holey-hole>

<holey-hole description="customer reviews"></holey-hole>

<holey-hole description="payment form" missing>
  <button>Pay now</button>
</holey-hole>`,
  },
  {
    id: 'css',
    cluster: 'web',
    x: 74,
    y: 62,
    name: 'CSS',
    detail: 'PostCSS plugin',
    state: 'Live',
    icon: brand('#663399', 'M0 0v20.16A3.84 3.84 0 0 0 3.84 24h16.32A3.84 3.84 0 0 0 24 20.16V3.84A3.84 3.84 0 0 0 20.16 0Zm14.256 13.08c1.56 0 2.28 1.08 2.304 2.64h-1.608c.024-.288-.048-.6-.144-.84-.096-.192-.288-.264-.552-.264-.456 0-.696.264-.696.84-.024.576.288.888.768 1.08.72.288 1.608.744 1.92 1.296q.432.648.432 1.656c0 1.608-.912 2.592-2.496 2.592-1.656 0-2.4-1.032-2.424-2.688h1.68c0 .792.264 1.176.792 1.176.264 0 .456-.072.552-.24.192-.312.24-1.176-.048-1.512-.312-.408-.912-.6-1.32-.816q-.828-.396-1.224-.936c-.24-.36-.36-.888-.36-1.536 0-1.44.936-2.472 2.424-2.448m5.4 0c1.584 0 2.304 1.08 2.328 2.64h-1.608c0-.288-.048-.6-.168-.84-.096-.192-.264-.264-.528-.264-.48 0-.72.264-.72.84s.288.888.792 1.08c.696.288 1.608.744 1.92 1.296.264.432.408.984.408 1.656.024 1.608-.888 2.592-2.472 2.592-1.68 0-2.424-1.056-2.448-2.688h1.68c0 .744.264 1.176.792 1.176.264 0 .456-.072.552-.24.216-.312.264-1.176-.048-1.512-.288-.408-.888-.6-1.32-.816-.552-.264-.96-.576-1.2-.936s-.36-.888-.36-1.536c-.024-1.44.912-2.472 2.4-2.448m-11.031.018c.711-.006 1.419.198 1.839.63.432.432.672 1.128.648 1.992H9.336c.024-.456-.096-.792-.432-.96-.312-.144-.768-.048-.888.24-.12.264-.192.576-.168.864v3.504c0 .744.264 1.128.768 1.128a.65.65 0 0 0 .552-.264c.168-.24.192-.552.168-.84h1.776c.096 1.632-.984 2.712-2.568 2.688-1.536 0-2.496-.864-2.472-2.472v-4.032c0-.816.24-1.44.696-1.848.432-.408 1.146-.624 1.857-.63'),
    lang: 'css',
    file: 'styles.css',
    install: 'npm install postcss-holey',
    href: '/learn/css/',
    cta: 'Open the tutorial and playground',
    holes: [
      found('1:4', 'todo', 'agree on a spacing scale with design', 'TODO: agree on a spacing scale with design'),
      found('4:3', 'hole', 'card padding from the spacing scale'),
      found('6:3', 'hole', 'brand colour from the design team'),
      found('7:3', 'hole', 'card border'),
      found('7:3', 'hole', 'border colour token'),
      found('11:3', 'comment', 'hover and focus states', 'TODO [Design]: hover and focus states'),
      found('13:3', 'hole', 'call-to-action colour'),
      found('14:16', 'missing', 'licensed web font'),
    ],
    code: `/* TODO: agree on a spacing scale with design */

.card {
  padding: hole("card padding from the spacing scale", 1rem);
  border-radius: 12px;
  background: hole("brand colour from the design team", #fbf1f3);
  border: hole("card border", 1px solid hole("border colour token", #efc3ca));
}

.buy {
  /* TODO [Design]: hover and focus states */
  color: white;
  background: hole("call-to-action colour", #1e4c09);
  font-family: hole("licensed web font");
}`,
  },
  {
    id: 'claude',
    cluster: 'conversations',
    x: 22,
    y: 78,
    name: 'Claude Code',
    detail: 'plugin',
    state: '',
    icon: brand('#D97757', 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'),
    lang: 'text',
    file: 'Holey pane',
    install: 'claude plugin install holey',
    href: '/claude/',
    cta: 'Holes in conversations',
    code: `1 needs you · 4 open

Needs you
◆ SQLite or JSON for storage?  decision

Open
◌ Write the migration script  task
  Needs the storage format first.
  Filled when: Old data loads
  Waits for: SQLite or JSON for storage?
  [ fill ] [ new session ] [ done ] [ dismiss ] [ not blocked ]
◐ Filter the pane by kind  idea
○ Verify the GitHub install  unknown

Recently closed
✓ Tune the extractor`,
  },
  {
    id: 'vscode',
    cluster: 'conversations',
    x: 66,
    y: 82,
    name: 'VS Code',
    detail: 'extension',
    state: '',
    icon: brand(agent('vscode').color, agent('vscode').path),
    lang: 'text',
    file: 'Holey view',
    install: 'code --install-extension holey-vscode-0.1.0.vsix',
    href: '/agents/vscode/',
    cta: 'Holes in conversations',
    code: `1 needs you · 3 open

NEEDS YOU
◆ SQLite or JSON for storage?  decision
  store.ts needs one format before the migration.
  "Pick SQLite or JSON before we go on."
  Filled when: a format is chosen
  Decide now: ( SQLite ) ( JSON )
  ( help me decide ) ( done ) ( dismiss )

OPEN
○ Add retries to the upload  task
◌ Write the migration script  task`,
  },
  {
    id: 'codex',
    cluster: 'conversations',
    x: 16,
    y: 92,
    name: 'Codex',
    detail: 'hook + skill',
    state: '',
    icon: brand(agent('codex').color, agent('codex').path),
    lang: 'text',
    file: 'Codex',
    install: 'git clone …/holey-codex ~/.codex/holey',
    href: '/agents/codex/',
    cta: 'Holes in conversations',
    code: `> what is still open?

Holey  1 needs you · 3 open

Needs you
◆  1  SQLite or JSON for storage?  (decision)

Open
○  2  Add retries to the upload  (task)
◌  3  Write the migration script  (task)

> for 1, take JSON

I've decided: JSON
That settles: SQLite or JSON for storage?`,
  },
  {
    id: 'gemini',
    cluster: 'conversations',
    x: 48,
    y: 93,
    name: 'Gemini CLI',
    detail: 'extension',
    state: '',
    icon: brand(agent('gemini').color, agent('gemini').path),
    lang: 'text',
    file: 'Gemini CLI',
    install: 'gemini extensions link ./holey-gemini',
    href: '/agents/gemini/',
    cta: 'Holes in conversations',
    code: `> /holes

Holey  1 needs you · 3 open

Needs you
◆  1  SQLite or JSON for storage?  (decision)

Open
○  2  Add retries to the upload  (task)
◌  3  Write the migration script  (task)

> /holes:fill 2

Please do this: Add retries to the upload
Done when: a failed upload is tried again`,
  },
]
