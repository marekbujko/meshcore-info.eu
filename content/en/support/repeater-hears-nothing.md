---
title: "Your repeater hears nothing"
lead: "Your repeater is up and running, but no node near it shows in its list. Check the preset, the receive gain, the antenna and interference, in that order."
description: "MeshCore repeater hears nothing? Check its radio preset, the boosted receive gain, the antenna and interference near its frequency, with the commands for each. Checked against firmware 1.18.0."
---

This page follows MeshCore firmware 1.18.0. Type the commands in the
[serial console](/firmware/console/) over USB, or over a remote login from your
companion. The [CLI commands](/guides/cli/) page explains each one.

## 1. Check what it hears {#check}

`neighbors` lists the repeaters it heard directly, from their last 8 adverts.
`stats-radio`, over USB only, shows the noise floor, the last signal strength
and the receive errors.

## 2. The preset matches your area {#preset}

```
get radio
```

The 4 values, frequency, bandwidth, spreading factor and coding rate, must
match the preset in the [settings for your area](/guides/settings/). If one
differs, the repeater hears nothing.

## 3. The boosted receive gain is on {#rxgain}

```
get radio.rxgain
```

It should say `on`. A repeater updated to 1.14.1 or later without erasing the
flash can have it `off`. Switch it on with `set radio.rxgain on`.

## 4. The antenna {#antenna}

Check the antenna is screwed on firmly, fits 868 MHz, and that its cable is
not crushed or wet. The [antenna guide](/guides/antenna/) covers connectors and
cable loss.

## 5. Interference deafens the radio {#agc}

A strong transmitter near your repeater's frequency can make its radio deaf to
weak signals. Resetting the radio's gain control every few seconds helps:

```
set agc.reset.interval 4
```

The value is in seconds, rounded down to a multiple of 4; `0` switches it off,
which is the default.

**Still stuck?** Ask your [local group](/community/), or see the other
[problems](/support/).
