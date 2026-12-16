// Line icons drawn for this site: one visual language, no brand marks.
const svg = (body: string) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`
const letters = (text: string, size = 8.5) =>
  `<text x="12" y="15.2" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="${size}" font-weight="700" fill="currentColor" stroke="none">${text}</text>`

export const technologies = [
  {
    id: 'typescript',
    cluster: 'languages web',
    x: 38,
    y: 37,
    name: 'TypeScript',
    detail: 'npm',
    state: 'Live',
    icon: svg(`<rect x="3" y="3" width="18" height="18" rx="3.5"/>${letters('TS')}`),
    lang: 'typescript',
    file: 'checkout.ts',
    install: 'npm install holey',
    href: '/learn/typescript/',
    cta: 'Open the tutorial and playground',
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
    icon: svg(`<rect x="3" y="3" width="18" height="18" rx="3.5"/>${letters('JS')}`),
    lang: 'javascript',
    file: 'checkout.js',
    install: 'npm install holey',
    href: '/learn/typescript/#try-it-yourself',
    cta: 'Open the playground',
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
    icon: svg(`<path d="M12 2.6 20.2 7.3v9.4L12 21.4 3.8 16.7V7.3Z"/>${letters('C#', 7.5)}`),
    lang: 'csharp',
    file: 'Checkout.cs',
    install: 'dotnet add package Holey',
    href: '/learn/csharp/',
    cta: 'Open the tutorial',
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
    icon: svg(`<path d="M7 4h10l4 5-9 11L3 9Z"/><path d="M3 9h18M9.5 9 12 20l2.5-11M7 4l2.5 5M17 4l-2.5 5"/>`),
    lang: 'ruby',
    file: 'checkout.rb',
    install: 'bundle add holey',
    href: '/learn/ruby/',
    cta: 'Open the tutorial',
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
    id: 'html',
    cluster: 'web',
    x: 50,
    y: 65,
    name: 'HTML',
    detail: 'custom element',
    state: 'Live',
    icon: svg(`<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>`),
    lang: 'html',
    file: 'index.html',
    install: 'npm install @holey/html',
    href: '/learn/html/',
    cta: 'Open the tutorial and playground',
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
    icon: svg(`<path d="M8.5 4C6.5 4 6 5 6 6.5v3C6 11 5 12 3.5 12 5 12 6 13 6 14.5v3C6 19 6.5 20 8.5 20M15.5 4c2 0 2.5 1 2.5 2.5v3c0 1.500 1 2.500 2.500 2.500-1.500 0-2.500 1-2.500 2.500v3c0 1.500-.5 2.500-2.500 2.500"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>`),
    lang: 'css',
    file: 'styles.css',
    install: 'npm install postcss-holey',
    href: '/learn/css/',
    cta: 'Open the tutorial and playground',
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
    x: 24,
    y: 88,
    name: 'Claude Code',
    detail: 'plugin',
    state: '',
    icon: svg(`<path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.6 3.600M14.8 14.8l3.600 3.600M18.4 5.6l-3.600 3.600M9.2 14.8l-3.600 3.600"/>`),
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
]
