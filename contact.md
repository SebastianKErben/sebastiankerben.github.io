---
title: Contact
intro: Questions, commissions, prints or just hello – I'm happy to hear from you.
permalink: /contact/
---
{% capture inquiry_body %}Hi Sebastian,

What it's about:
Date / timeframe:
Location:
Scope (e.g. hours, number of photos, usage):
Budget:

{% endcapture %}
<div class="prose legal contact" markdown="1">

The easiest way to reach me is by e-mail. I usually reply within a few days.

<p class="contact-cta">{% include email.html label="Write me an e-mail" class="button" subject="Hello" %}<br>
<small>{% include email.html %}</small></p>

## Commissions

I'm open to photography commissions such as portraits, events and editorial work, as well as requests for prints or licensing existing photos. To give you a useful answer quickly, it helps to mention:

- what it's about and what the photos are for
- date or timeframe and location
- rough scope (hours, number of images, how they'll be used)
- your budget, if you already have one

<p>{% include email.html label="Send a commission request" subject="Commission request" body=inquiry_body %}</p>

## Elsewhere

You can also find my work on [Instagram]({{ site.social.instagram }}) and [Fotoapp]({{ site.social.fotoapp }}).

</div>
