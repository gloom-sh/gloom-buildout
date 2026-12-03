# TheBuildout for Gloomberb

AI infrastructure and data-center supply chain intelligence from [TheBuildout](https://thebuildout.ai): themes, companies, sites, hiring, deals, flow diagrams, and a facilities layer on the World Map (`MAP`).

## Install

```sh
gloom install gloom-sh/gloom-buildout
```

Open `TBO` in the command bar for the market board, or `TBOC <ticker>` (for example `TBOC NVDA`) for a company's power/hosting deals, sites, hiring, and signals.

## Data and access

Fetches directly from `api.thebuildout.ai`. Free access shows limited public data; full access uses an active TheBuildout Pro subscription linked to your Gloom Cloud account.

## Development

```sh
bun install
ln -s /path/to/gloomberb node_modules/gloomberb
ln -s /path/to/gloomberb/node_modules/react node_modules/react
bun run typecheck
bun test
```

## License

MIT
