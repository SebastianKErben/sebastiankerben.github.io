---
title: Privacy
intro: Datenschutzerklärung · Privacy policy
permalink: /privacy/
---
{% comment %}
  Contact details come from `contact:` in _config.yml.
  The German text is the legally relevant version.
{% endcomment %}
{% capture authority_de %}{% assign _v = site.contact.state | default: "" %}{% if _v != "" %}in {{ site.contact.state }}{% else %}<span class="placeholder">[Bundesland]</span>{% endif %}{% endcapture %}
{% capture authority_en %}{% assign _v = site.contact.state | default: "" %}{% if _v != "" %}in {{ site.contact.state }}{% else %}<span class="placeholder">[federal state]</span>{% endif %}{% endcapture %}
<div class="prose legal">

<section lang="de" markdown="1">

## Verantwortlicher

{% include address.html %}<br>
E-Mail: {% include email.html %}

## Kurz gesagt

Diese Website setzt keine Cookies, verwendet kein Tracking und keine Analyse-Tools und lädt keine Inhalte von fremden Servern. Schriften und Bilder werden direkt von dieser Website ausgeliefert.

## Hosting

Die Website wird bei GitHub Pages gehostet, einem Dienst der GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf einer Seite verarbeitet GitHub technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Abrufs, die aufgerufene Adresse sowie Browser- und Systeminformationen. Das ist nötig, um die Website auszuliefern und vor Missbrauch zu schützen.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse liegt in einer sicheren und zuverlässigen Bereitstellung dieser Website. Dabei können Daten in die USA übermittelt werden. GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Weitere Informationen finden Sie in der [Datenschutzerklärung von GitHub](https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement).

## Kontakt per E-Mail

Wenn Sie mir eine E-Mail schreiben, etwa über die [Kontaktseite]({{ '/contact/' | relative_url }}), verarbeite ich Ihre Angaben nur, um Ihre Anfrage zu beantworten und gegebenenfalls einen Auftrag anzubahnen oder durchzuführen (Art. 6 Abs. 1 lit. b bzw. f DSGVO). Die Daten werden gelöscht, sobald sie dafür nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.

## Links zu anderen Websites

Diese Website verlinkt auf Profile bei Instagram und Fotoapp. Daten werden an diese Dienste erst übertragen, wenn Sie einen solchen Link anklicken. Dann gelten die Datenschutzbestimmungen des jeweiligen Anbieters.

## Ihre Rechte

Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Wenden Sie sich dazu einfach per E-Mail an mich.

Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, zum Beispiel bei der Behörde Ihres Wohnorts oder der für mich zuständigen Behörde {{ authority_de }}.

</section>

<section lang="en" class="legal-translation" markdown="1">

## Privacy policy (English)

*Translation for convenience. The German version above is legally binding.*

## Controller

{% include address.html %}<br>
E-mail: {% include email.html %}

## In short

This website sets no cookies, uses no tracking or analytics tools and loads no content from third-party servers. Fonts and images are served directly from this website.

## Hosting

This website is hosted on GitHub Pages, a service of GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. When you open a page, GitHub processes technically necessary data, in particular your IP address, the date and time of the request, the requested address, and browser and system information. This is required to deliver the website and protect it from abuse.

The legal basis is Art. 6(1)(f) GDPR. My legitimate interest is providing this website securely and reliably. Data may be transferred to the USA in the process. GitHub is certified under the EU-US Data Privacy Framework. For details, see [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

## Contact by e-mail

If you send me an e-mail, for example via the [contact page]({{ '/contact/' | relative_url }}), I only process your details to answer your request and, where applicable, to prepare or carry out a commission (Art. 6(1)(b) or (f) GDPR). The data is deleted once it is no longer needed for this purpose and no statutory retention obligations apply.

## Links to other websites

This website links to profiles on Instagram and Fotoapp. No data is transferred to these services unless you click such a link. Their own privacy policies then apply.

## Your rights

You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and to object to processing (Art. 21 GDPR). Just contact me by e-mail.

You also have the right to lodge a complaint with a data protection supervisory authority, for example the authority where you live or the authority responsible for me {{ authority_en }}.

</section>

</div>
