# Context map

Walk the gates top to bottom. Open a file only when its gate matches the message; open nothing when none match. Add a gate when a kind of question keeps coming up, and remove gates that never fire.

## Always loaded (by the hook; don't open again)
- Current state → [state](state.md)
- Recent conversations (the newest of them all: [thread](thread.md))

## Gates
- Asking why something was decided, or about to undo a past decision → [decisions](decisions.md)
- Something keeps going wrong, or working on PersiAlgo itself → [friction log](friction-log.md)
- Asking about an older conversation → search [log](log/) by date or keyword (grep; never read whole files)

<!-- Project gates go below. Point at docs where they already live, e.g.:
- API endpoints, request formats or error codes → [API reference](../docs/api.md)
- Deploying, environments or release steps → [deployment](../docs/deploy.md)
-->
