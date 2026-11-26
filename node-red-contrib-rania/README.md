# node-red-contrib-rania

A simple custom Node-RED node that converts the incoming `msg.payload` string to lower case.

## Overview

This node was created as part of an IoT applications lab (TP2) to learn how to build,
test and publish a custom Node-RED node.

## Installation

From the Node-RED palette manager (**Manage palette → Install**), search for
`node-red-contrib-rania`, or run in your Node-RED user directory (`~/.node-red`):

```bash
npm install node-red-contrib-rania
```

## How to use

1. Drag the **rania-lowercase** node (category *function*) into your flow.
2. Wire it as: `inject` → `rania-lowercase` → `debug`.
3. In the `inject` node, set the payload type to *string*, e.g. `MY NAME IS RANIA`.
4. Deploy and click the inject button.
5. The debug sidebar shows: `my name is rania`.

## Inputs

| Property | Type | Description |
|----------|------|-------------|
| `payload` | string | The text to convert to lower case |

## Outputs

| Property | Type | Description |
|----------|------|-------------|
| `payload` | string | The input text in lower case |

If `msg.payload` is not a string, the node logs a warning and does not forward the message.

## License

Apache-2.0
