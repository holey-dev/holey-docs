import type { TutorialStep } from './types'

// Output captured from the real `holey` crate (checklist and runtime).
export const steps: TutorialStep[] = [
  {
    "title": "Write down what you know",
    "description": "<p>You are building the checkout of a plant shop. You know how to add up a cart. Tax and shipping are somebody else's decision, and they have not made it yet.</p><p>So you leave comments. Holey reports each of them as a <strong>warning</strong>: nobody has decided what should happen with them.</p>",
    "code": "use crate::Item;\n\npub fn checkout(cart: &[Item]) -> f64 {\n    // TODO: validate the cart\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    // TODO: add tax\n    // TODO: add shipping\n    subtotal\n}",
    "diagnostics": [
      {
        "line": 4,
        "severity": "warning",
        "message": "HOLEY0308 todo: validate the cart"
      },
      {
        "line": 6,
        "severity": "warning",
        "message": "HOLEY0308 todo: add tax"
      },
      {
        "line": 7,
        "severity": "warning",
        "message": "HOLEY0308 todo: add shipping"
      }
    ],
    "outputLabel": "cargo run",
    "output": "total: 38.00"
  },
  {
    "title": "Tag what can wait",
    "description": "<p>Validation is a good idea, but not today. Put a tag in brackets behind the keyword.</p><p>The comment is now a <strong>hole comment</strong>: it says how it should be handled, so it is only reported as information.</p>",
    "code": "use crate::Item;\n\npub fn checkout(cart: &[Item]) -> f64 {\n    // TODO [Idea]: validate the cart\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    // TODO: add tax\n    // TODO: add shipping\n    subtotal\n}",
    "diagnostics": [
      {
        "line": 4,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 6,
        "severity": "warning",
        "message": "HOLEY0308 todo: add tax"
      },
      {
        "line": 7,
        "severity": "warning",
        "message": "HOLEY0308 todo: add shipping"
      }
    ],
    "outputLabel": "cargo run",
    "output": "total: 38.00",
    "quiz": {
      "question": "Which comment does Holey still treat as a plain todo comment?",
      "options": [
        {
          "label": "// TODO [Refactor]: split this function",
          "feedback": "The tag makes it a hole comment."
        },
        {
          "label": "// TODO: split this function",
          "correct": true,
          "feedback": "No tag, so nobody has decided how to handle it: a warning."
        },
        {
          "label": "// this is not a TODO",
          "feedback": "The keyword is not the first word, so this is no hole at all."
        }
      ]
    }
  },
  {
    "title": "Make a hole that runs",
    "description": "<p>The total is wrong without tax, and the rest of the shop needs a total. Replace the comment with <code>hole!</code>: a description and a stand-in value.</p><p>The program now runs with 20 % tax and says so when it gets there. The hole has the type of its stand-in, so everything around it type-checks as it will later.</p>",
    "code": "use holey::hole;\nuse crate::Item;\n\npub fn checkout(cart: &[Item]) -> f64 {\n    // TODO [Idea]: validate the cart\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    let tax_rate = hole!(\"read the tax rate for the customer's country\", 0.2);\n    // TODO: add shipping\n    subtotal * (1.0 + tax_rate)\n}",
    "diagnostics": [
      {
        "line": 5,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 7,
        "severity": "info",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 8,
        "severity": "warning",
        "message": "HOLEY0308 todo: add shipping"
      }
    ],
    "outputLabel": "cargo run",
    "output": "◍ hole  read the tax rate for the customer's country  (src/checkout.rs:7:20 in shop::checkout)\ntotal: 45.60"
  },
  {
    "title": "Mark what must not run silently",
    "show": "output",
    "description": "<p>Shipping is different: there is no sensible stand-in, and an order without shipping costs must never go through. Rust already has the word for this: <code>todo!</code>.</p><p>It fits wherever a value is expected and panics when it is reached. Holey lists it, and <code>unimplemented!</code>, as a <strong>missing implementation</strong>.</p>",
    "code": "use holey::hole;\nuse crate::Item;\n\npub fn checkout(cart: &[Item]) -> f64 {\n    // TODO [Idea]: validate the cart\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    let tax_rate = hole!(\"read the tax rate for the customer's country\", 0.2);\n    let shipping: f64 = todo!(\"calculate shipping for the chosen carrier\");\n    subtotal * (1.0 + tax_rate) + shipping\n}",
    "diagnostics": [
      {
        "line": 5,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 7,
        "severity": "info",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 8,
        "severity": "warning",
        "message": "HOLEY0501 missing: calculate shipping for the chosen carrier"
      }
    ],
    "outputLabel": "cargo run",
    "output": "◍ hole  read the tax rate for the customer's country  (src/checkout.rs:7:20 in shop::checkout)\n\nthread 'main' panicked at src/checkout.rs:8:25:\nnot yet implemented: calculate shipping for the chosen carrier",
    "quiz": {
      "question": "When do you reach for todo! instead of hole!?",
      "options": [
        {
          "label": "When the program should keep running with a stand-in",
          "feedback": "That is hole! with a temporary implementation."
        },
        {
          "label": "When reaching this place without a real implementation would be wrong",
          "correct": true,
          "feedback": "A missing implementation fails loudly instead of continuing with a guess."
        },
        {
          "label": "When the note is only for me",
          "feedback": "That is a comment, tagged if you know what kind of note it is."
        }
      ]
    }
  },
  {
    "title": "Put a hole inside a hole",
    "show": "output",
    "description": "<p>You want to show the checkout to the shop owner today, so it has to run. Give shipping a stand-in, and leave the part you know least about as a hole of its own.</p><p>A stand-in is evaluated when the hole is reached, so it can be any expression, including one with more holes. Both are on the list.</p>",
    "code": "use holey::hole;\nuse crate::Item;\n\npub fn checkout(cart: &[Item]) -> f64 {\n    // TODO [Idea]: validate the cart\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    let tax_rate = hole!(\"read the tax rate for the customer's country\", 0.2);\n    let shipping = hole!(\n        \"calculate shipping for the chosen carrier\",\n        4.9 + hole!(\"add the surcharge for bulky items\", 0.0)\n    );\n    subtotal * (1.0 + tax_rate) + shipping\n}",
    "diagnostics": [
      {
        "line": 5,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 7,
        "severity": "info",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 8,
        "severity": "info",
        "message": "HOLEY0206 hole: calculate shipping for the chosen carrier"
      },
      {
        "line": 10,
        "severity": "info",
        "message": "HOLEY0206 hole: add the surcharge for bulky items"
      }
    ],
    "outputLabel": "cargo run",
    "output": "◍ hole  read the tax rate for the customer's country  (src/checkout.rs:7:20 in shop::checkout)\n◍ hole  calculate shipping for the chosen carrier  (src/checkout.rs:8:20 in shop::checkout)\n◍ hole  add the surcharge for bulky items  (src/checkout.rs:10:15 in shop::checkout)\ntotal: 50.50"
  },
  {
    "title": "Try to release it",
    "show": "output",
    "description": "<p>The prototype works and has no warnings. That must not mean it ships. In release mode every hole is a <strong>warning</strong>, and the command fails while one is left.</p><p>This is your list of what stands between the prototype and production.</p>",
    "code": "use holey::hole;\nuse crate::Item;\n\npub fn checkout(cart: &[Item]) -> f64 {\n    // TODO [Idea]: validate the cart\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    let tax_rate = hole!(\"read the tax rate for the customer's country\", 0.2);\n    let shipping = hole!(\n        \"calculate shipping for the chosen carrier\",\n        4.9 + hole!(\"add the surcharge for bulky items\", 0.0)\n    );\n    subtotal * (1.0 + tax_rate) + shipping\n}",
    "diagnostics": [
      {
        "line": 5,
        "severity": "warning",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 7,
        "severity": "warning",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 8,
        "severity": "warning",
        "message": "HOLEY0206 hole: calculate shipping for the chosen carrier"
      },
      {
        "line": 10,
        "severity": "warning",
        "message": "HOLEY0206 hole: add the surcharge for bulky items"
      }
    ],
    "outputLabel": "cargo holey --release",
    "output": "src/checkout.rs\n  5:8    ⚠ comment  [Idea] validate the cart  HOLEY0307\n  7:20   ⚠ hole     read the tax rate for the customer's country  HOLEY0206\n  8:20   ⚠ hole     calculate shipping for the chosen carrier  HOLEY0206\n  10:15  ⚠ hole     add the surcharge for bulky items  HOLEY0206\n\n4 holes · 0 errors, 4 warnings, 0 infos\nexit code 1"
  },
  {
    "title": "Fill the holes",
    "description": "<p>The decisions are made: tax comes from the configuration, the carrier from the order, and validation happens before checkout.</p><p>Each hole is replaced by its real implementation. The list is empty, and the release check passes.</p>",
    "code": "use crate::{shipping, Carrier, Config, Item};\n\npub fn checkout(cart: &[Item], config: &Config, carrier: Carrier) -> f64 {\n    let subtotal: f64 = cart.iter().map(|item| item.price).sum();\n    let shipping = if subtotal >= config.free_shipping_from {\n        0.0\n    } else {\n        shipping::cost(carrier)\n    };\n    subtotal * (1.0 + config.tax_rate) + shipping\n}",
    "diagnostics": [],
    "outputLabel": "cargo holey --release",
    "output": "No holes. Nothing left to fill in.\nexit code 0"
  }
]
