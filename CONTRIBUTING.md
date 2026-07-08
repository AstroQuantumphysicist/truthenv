# Contributing to truthenv

Thanks for your interest in contributing! This is a small, focused library, so contributions should keep it that way.

## Getting Started

```bash
git clone https://github.com/AstroQuantumphysicist/truthenv.git
cd truthenv
npm test
```

No build step, no dependencies. Just edit and test.

## Guidelines

- **Keep it zero-dependency.** If you need a utility, inline it.
- **Keep it small.** The entire library is two functions. Additions should justify their weight.
- **Test your changes.** Run `npm test` before submitting.
- **Match the existing style.** No semicolons? Semicolons? Check the code and follow suit.

## Submitting Changes

1. Fork the repo and create a branch from `main`.
2. Make your changes.
3. Run `npm test` and make sure it passes.
4. Open a pull request with a clear description of what changed and why.

## Reporting Bugs

Open an issue with:

- What you expected to happen
- What actually happened
- The env value you passed (if relevant)

## Adding Recognized Values

If you want to add a new boolean string (e.g. `affirmative`/`negative`), open an issue first. New values should be commonly used in real `.env` files, CI configs, or hosting dashboards — not obscure edge cases.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
