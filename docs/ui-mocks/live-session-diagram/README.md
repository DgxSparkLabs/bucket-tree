# Live session diagram

How the browsers of a live session are linked. It shows the relay and the peers.

## When it shows

It is a picture for the reader of the document, not a part of the screen. It explains who talks to whom.

## Situations

### Mesh

![Mesh](mesh.svg)

The relay passes sealed connection offers and is used only to start or to join. It sees no board and no key. Every browser keeps its own copy and links directly to every other browser over encrypted data channels. After the start the session runs without the relay.

## Rules in the document

- PRD section 10, *Live co-editing*, *The session*: the relay only introduces browsers, and every peer connects to every other peer.
