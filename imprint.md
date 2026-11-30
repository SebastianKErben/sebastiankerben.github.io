---
title: Imprint
intro: Impressum · Legal notice
permalink: /imprint/
---
{% comment %}
  Contact details come from `contact:` in _config.yml.
  The German text is the legally relevant version.
{% endcomment %}
<div class="prose legal">

<section lang="de" markdown="1">

## Angaben gemäß § 5 DDG

{% include address.html %}

## Kontakt

E-Mail: {% include email.html %}{% assign _v = site.contact.phone | default: "" %}{% if _v != "" %}<br>
Telefon: <a href="tel:{{ site.contact.phone | remove: " " | remove: "-" | remove: "/" }}">{{ site.contact.phone }}</a>{% endif %}

## Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV

{{ site.author.name }}, Anschrift wie oben

## Urheberrecht

Alle Fotografien und Texte auf dieser Website sind urheberrechtlich geschützt und stammen, soweit nicht anders angegeben, von {{ site.author.name }}. Eine Verwendung, Vervielfältigung oder Weitergabe ist nur mit vorheriger Zustimmung erlaubt. Anfragen gerne über die [Kontaktseite]({{ '/contact/' | relative_url }}).

## Schriften

Die verwendeten Schriften Schibsted Grotesk, Newsreader und JetBrains Mono stehen unter der [SIL Open Font License 1.1](https://openfontlicense.org) und werden direkt von dieser Website ausgeliefert.

</section>

<section lang="en" class="legal-translation" markdown="1">

## Legal notice (English)

*Translation for convenience. The German version above is legally binding.*

## Information pursuant to § 5 DDG

{% include address.html %}

## Contact

E-mail: {% include email.html %}{% assign _v = site.contact.phone | default: "" %}{% if _v != "" %}<br>
Phone: <a href="tel:{{ site.contact.phone | remove: " " | remove: "-" | remove: "/" }}">{{ site.contact.phone }}</a>{% endif %}

## Responsible for content pursuant to § 18 (2) MStV

{{ site.author.name }}, address as above

## Copyright

All photographs and texts on this website are protected by copyright and, unless stated otherwise, are by {{ site.author.name }}. Any use, reproduction or distribution requires prior permission. Please get in touch via the [contact page]({{ '/contact/' | relative_url }}).

## Fonts

The fonts Schibsted Grotesk, Newsreader and JetBrains Mono are licensed under the [SIL Open Font License 1.1](https://openfontlicense.org) and are served directly from this website.

</section>

</div>
