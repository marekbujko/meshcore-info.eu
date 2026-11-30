---
title: "Messages do not arrive"
lead: "You send a message and the other side never gets it. Find out whether it is a direct message or a channel, then check the causes for that kind."
description: "MeshCore messages not arriving? Check contacts on both sides, regions on the repeaters, the channel name and key, and the reach of your node. Checked against firmware 1.18.0."
---

This page follows MeshCore firmware 1.18.0. First check that your node sees
other nodes at all; if it does not, start with
[no nodes or contacts](/support/no-nodes/).

## A direct message does not arrive {#direct}

**You both need the other as a contact.** A node drops a message from someone
it does not know, without telling the sender. Send a flood advert, and ask the
other person to send one too. Then both of you appear in the other's list.

**Old contacts work, new ones never do.** A first message floods, and a repeater
only passes it on when it holds the message's region. Later messages follow a
learned route, which no region check stops. Ask your
[local group](/community/) which regions the repeaters around you hold, and
check [the settings for your area](/guides/settings/#traffic).

**It worked before and stopped.** A message to a known contact follows the
route it learned. When a repeater on that route goes away, the message gets
lost on the way. Reset the path to that contact in the app, so the next message
floods and finds a new route.

## A channel message does not arrive {#channel}

**You use the same channel.** A channel is a name and a key. For a hashtag
channel such as `#nl`, the key follows from the name, so the same name gives the
same channel. Check the spelling, with the `#`. For a private channel, both of
you need the same key. [Find channels](/guides/channels/) shows the channels
heard in your country, with their keys.

**The repeaters around you hold the region of the channel.** A channel message
always floods. A repeater that does not hold its region does not pass it on, as
with a first direct message above.

## Your message does not get out {#reach}

Without a repeater in reach, your message only reaches the radios close to you.
Take the node outside or to a high window, and check the antenna is on. The
[maps](/map/) show where repeaters are.

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
