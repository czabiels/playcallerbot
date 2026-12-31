# Slatewave Playcaller Bot

[Browse the playcaller encyclopedia](ENCYCLOPEDIA.md) · [Structured profiles](profiles.json)

Search historical NFL and Division I playcalling examples by coach, team, concept or situation. Coverage is selective. A team is the setting of the example. Always verify game-day duties separately, especially after staff changes.

## Search

Use Node 24. No dependencies or credentials.

    node lookup.mjs "Chiefs defense"
    node lookup.mjs "Riley counter"
    node lookup.mjs "third and 6"
    node lookup.mjs

The last command returns all records. Import lookup from lookup.mjs for the same JSON structure. No match returns an empty list.

## Evidence

- **caller** indicates published support for calling plays during the referenced tenure. It does not certify every game.
- **game example** limits evidence to a particular game.
- **announced plan** and **stated intent** describe what a coach intended.
- **system only** leaves individual playcalling responsibility open.

The first link supplies scheme context. Additional links cover roles or examples. Reports and interviews support the evidence field. No independent video review was performed. Every situation and proposed response belongs to pending film review. Do not use these as measured tendencies or historical backtest inputs.

## Extend the reference

Add a record to profiles.json for each new period or team. Keep old examples intact. Run node --test and node build.mjs before committing the updated encyclopedia.

For future film review, record the game, snap, score, down, distance, field position, personnel on both sides, motion, protection, rushers and coverage after the snap. Distinguish an audible from the original call when evidence allows. Compare similar opponents and keep counterexamples before promoting a hypothesis. Store reviewed plays separately so they can be traced to their source.
