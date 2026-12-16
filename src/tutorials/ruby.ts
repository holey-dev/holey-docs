import type { TutorialStep } from './types'

// Output captured from the real `holey` gem (analyzer and runtime).
export const steps: TutorialStep[] = [
  {
    "title": "Write down what you know",
    "description": "<p>You are building the checkout of a plant shop. You know how to add up a cart. Tax and shipping are somebody else's decision, and they have not made it yet.</p><p>So you leave comments. Holey reports each of them as a <strong>warning</strong>: nobody has decided what should happen with them.</p>",
    "code": "require \"holey\"\n\ndef checkout(cart, config)\n  # TODO: validate the cart\n  subtotal = cart.sum { |item| item[:price] }\n  # TODO: add tax\n  # TODO: add shipping\n  { total: subtotal }\nend",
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
    "outputLabel": "ruby main.rb",
    "output": "{total: 38}"
  },
  {
    "title": "Tag what can wait",
    "description": "<p>Validation is a good idea, but not today. Put a tag in brackets behind the keyword.</p><p>The comment is now a <strong>hole comment</strong>: it says how it should be handled, so it is only reported as information.</p>",
    "code": "require \"holey\"\n\ndef checkout(cart, config)\n  # TODO [Idea]: validate the cart\n  subtotal = cart.sum { |item| item[:price] }\n  # TODO: add tax\n  # TODO: add shipping\n  { total: subtotal }\nend",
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
    "outputLabel": "ruby main.rb",
    "output": "{total: 38}",
    "quiz": {
      "question": "Which comment does Holey still treat as a plain todo comment?",
      "options": [
        {
          "label": "# TODO [Refactor]: split this method",
          "feedback": "The tag makes it a hole comment."
        },
        {
          "label": "# TODO: split this method",
          "correct": true,
          "feedback": "No tag, so nobody has decided how to handle it: a warning."
        },
        {
          "label": "# this is not a TODO",
          "feedback": "The keyword is not the first word, so this is no hole at all."
        }
      ]
    }
  },
  {
    "title": "Make a hole that runs",
    "description": "<p>The total is wrong without tax, and the rest of the shop needs a total. Replace the comment with <code>hole</code>: a description and a stand-in value.</p><p>The program now runs with 20 % tax, says so every time it gets there, and the stand-in cannot be mistaken for real code.</p>",
    "code": "require \"holey\"\n\ndef checkout(cart, config)\n  # TODO [Idea]: validate the cart\n  subtotal = cart.sum { |item| item[:price] }\n  tax_rate = hole \"read the tax rate for the customer's country\", 0.2\n  # TODO: add shipping\n  { total: subtotal * (1 + tax_rate) }\nend",
    "diagnostics": [
      {
        "line": 4,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 6,
        "severity": "info",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 7,
        "severity": "warning",
        "message": "HOLEY0308 todo: add shipping"
      }
    ],
    "outputLabel": "ruby main.rb",
    "output": "◍ hole  read the tax rate for the customer's country  (checkout.rb:6:14 in checkout)\n{total: 45.6}"
  },
  {
    "title": "Mark what must not run silently",
    "show": "output",
    "description": "<p>Shipping is different: there is no sensible stand-in, and an order without shipping costs must never go through. Use <code>todo</code>.</p><p>It reports the hole and raises Ruby's own <code>NotImplementedError</code>. That is a <code>ScriptError</code>, so a bare <code>rescue</code> does not swallow it. <code>raise NotImplementedError, \"…\"</code> is recognized as well.</p>",
    "code": "require \"holey\"\n\ndef checkout(cart, config)\n  # TODO [Idea]: validate the cart\n  subtotal = cart.sum { |item| item[:price] }\n  tax_rate = hole \"read the tax rate for the customer's country\", 0.2\n  shipping = todo \"calculate shipping for the chosen carrier\"\n  { total: subtotal * (1 + tax_rate) + shipping }\nend",
    "diagnostics": [
      {
        "line": 4,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 6,
        "severity": "info",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 7,
        "severity": "warning",
        "message": "HOLEY0501 missing: calculate shipping for the chosen carrier"
      }
    ],
    "outputLabel": "ruby main.rb",
    "output": "◍ hole  read the tax rate for the customer's country  (checkout.rb:6:14 in checkout)\n✖ hole  calculate shipping for the chosen carrier  (checkout.rb:7:14 in checkout)\nHoley::NotImplemented: calculate shipping for the chosen carrier",
    "quiz": {
      "question": "When do you reach for todo instead of hole?",
      "options": [
        {
          "label": "When the program should keep running with a stand-in",
          "feedback": "That is hole with a temporary implementation."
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
    "title": "Let a person fill the hole",
    "show": "output",
    "description": "<p>You want to show the checkout to the shop owner today. Let the hole <em>ask</em>. A block that takes a parameter receives the hole, and <code>choose</code> pauses the program and offers the options in the terminal or in the Sidecar.</p><p>Now you can try both carriers without touching the code, and find out together what should happen.</p>",
    "code": "require \"holey\"\n\ndef checkout(cart, config)\n  # TODO [Idea]: validate the cart\n  subtotal = cart.sum { |item| item[:price] }\n  tax_rate = hole \"read the tax rate for the customer's country\", 0.2\n  carrier = hole(\"let the customer pick a carrier\") { |h| h.choose([\"bike courier\", \"parcel service\"]) }\n  shipping = hole(\"calculate shipping for the chosen carrier\") { carrier == \"bike courier\" ? 3.5 : 4.9 }\n  { total: subtotal * (1 + tax_rate) + shipping }\nend",
    "diagnostics": [
      {
        "line": 4,
        "severity": "info",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 6,
        "severity": "info",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 7,
        "severity": "info",
        "message": "HOLEY0206 hole: let the customer pick a carrier"
      },
      {
        "line": 8,
        "severity": "info",
        "message": "HOLEY0206 hole: calculate shipping for the chosen carrier"
      }
    ],
    "outputLabel": "ruby main.rb",
    "output": "◍ hole  read the tax rate for the customer's country  (checkout.rb:6:14 in checkout)\n◍ hole  let the customer pick a carrier  (checkout.rb:7:13 in checkout)\n\n◍ let the customer pick a carrier\n  checkout.rb:7:13\n  1) bike courier\n  2) parcel service\n  choose 1-2: 1\n◍ hole  calculate shipping for the chosen carrier  (checkout.rb:8:14 in checkout)\n{total: 49.1}"
  },
  {
    "title": "Try to release it",
    "show": "output",
    "description": "<p>The prototype works and has no warnings. That must not mean it ships. In a release build every hole is a <strong>warning</strong>, and the command fails while one is left.</p><p>This is your list of what stands between the prototype and production.</p>",
    "code": "require \"holey\"\n\ndef checkout(cart, config)\n  # TODO [Idea]: validate the cart\n  subtotal = cart.sum { |item| item[:price] }\n  tax_rate = hole \"read the tax rate for the customer's country\", 0.2\n  carrier = hole(\"let the customer pick a carrier\") { |h| h.choose([\"bike courier\", \"parcel service\"]) }\n  shipping = hole(\"calculate shipping for the chosen carrier\") { carrier == \"bike courier\" ? 3.5 : 4.9 }\n  { total: subtotal * (1 + tax_rate) + shipping }\nend",
    "diagnostics": [
      {
        "line": 4,
        "severity": "warning",
        "message": "HOLEY0307 comment: [Idea] validate the cart"
      },
      {
        "line": 6,
        "severity": "warning",
        "message": "HOLEY0206 hole: read the tax rate for the customer's country"
      },
      {
        "line": 7,
        "severity": "warning",
        "message": "HOLEY0206 hole: let the customer pick a carrier"
      },
      {
        "line": 8,
        "severity": "warning",
        "message": "HOLEY0206 hole: calculate shipping for the chosen carrier"
      }
    ],
    "outputLabel": "holey --release",
    "output": "checkout.rb\n  4:5   ⚠ comment  [Idea] validate the cart  HOLEY0307\n  6:14  ⚠ hole     read the tax rate for the customer's country  HOLEY0206\n  7:13  ⚠ hole     let the customer pick a carrier  HOLEY0206\n  8:14  ⚠ hole     calculate shipping for the chosen carrier  HOLEY0206\n\n4 holes · 0 errors, 4 warnings, 0 infos\nexit code 1"
  },
  {
    "title": "Fill the holes",
    "description": "<p>The decisions are made: tax comes from the configuration, the carrier from the order, and validation happens before checkout.</p><p>Each hole is replaced by its real implementation. The list is empty, and the release check passes.</p>",
    "code": "require_relative \"shipping\"\n\ndef checkout(cart, config, carrier)\n  subtotal = cart.sum { |item| item[:price] }\n  shipping = subtotal >= config[:free_shipping_from] ? 0 : Shipping.for(carrier)\n  { total: subtotal * (1 + config[:tax_rate]) + shipping }\nend",
    "diagnostics": [],
    "outputLabel": "holey --release",
    "output": "No holes. Nothing left to fill in.\nexit code 0"
  }
]
