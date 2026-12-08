# Content source register

## Statuses

- `confirmed-request` — directly confirmed in client correspondence.
- `client-concept` — supplied in the concept document but not yet a production fact.
- `client-demo-approved` — client supplied and approved for this demo.
- `user-project-approved` — supplied or explicitly selected by the user for the current project.
- `enhanced-visualization` — materially edited image; may illustrate a possible appearance but not the factual current state.
- `illustrative-menu-media` — cross-project food media approved for the demo; not proof of the future Kaffeehaus offer.
- `ai-generated-visualization` — generated concept image marked `KI-Visualisierung` wherever it is shown as an article cover.
- `draft` — SaaleWeb editorial proposal.
- `blocked` — must not be published as fact before confirmation.

## Sources

| ID   | Source                                                              | Role                                                                         |
| ---- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| S-01 | Client correspondence dated 02.10.2026                              | priorities, capacity, language, contact, planned opening, calendar phase     |
| S-02 | `Kaffeehaus Meuschau Grundkonzept (1).docx`, dated 25.09.2026       | target groups, use cases and moodboard                                       |
| S-03 | Original KLOTZ/Kaffeehaus Lastenheft                                | information architecture, conversion and quality requirements                |
| S-04 | Six client-supplied JPEG photographs                                | real venue presentation; demo use approved                                   |
| S-05 | `D:\projects\Waldschlösschen`                                       | read-only UX/code reference for menu behavior, not a content source          |
| S-06 | SaaleWeb editorial direction dated 06.10.2026                       | product-ready public voice; events available from spring 2027                |
| S-07 | Client-supplied KM brand mark dated 06.10.2026                      | responsive website logo and cross-device application icons                   |
| S-08 | Client-supplied future header logo dated 06.10.2026                 | corrected `Meuschau` wordmark and prepared future header assets              |
| S-09 | SaaleWeb menu direction dated 06.10.2026                            | compact weekend menu and separate buffet/event catering concept              |
| S-10 | Six user-supplied enhanced PNG images dated 07.10.2026              | visualized future appearance derived from the original venue photographs     |
| S-11 | `D:\projects\neue-liebe-v2\neue-liebe-v2`, menu snapshot 08.10.2026 | user-approved dishes, reference prices, WebP posters and WebM clips          |
| S-12 | User brief dated 08.12.2026                                         | local demonstration article about the planned opening and introductory offer |
| S-13 | Built-in ImageGen, 08.12.2026                                       | concept banner for the opening article                                       |

## Confirmed facts

- planned opening spring 2027 — S-01, `confirmed-request`;
- main focus seminars/events, café secondary on weekends — S-01, `confirmed-request`;
- capacity 60–75 plus courtyard — S-01, `confirmed-request`;
- public contact only `info@kaffeehaus-meuschau.de` — S-01, `confirmed-request`;
- German only — S-01, `confirmed-request`;
- use of supplied photographs for demo allowed — S-01/S-04, `client-demo-approved`.
- use of the supplied KM brand mark for website blocks and device icons — S-07, `user-project-approved`.
- use of the supplied header logo as the basis for a corrected future header asset — S-08, `user-project-approved`.

Address, history, exact equipment, opening hours, packages, prices, catering and availability remain unconfirmed and must not enter structured data.

## Content mapping for the presentation demo

| Public content area                                                                                                  | Source and status                                                      | Editorial boundary                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seminars, training, workshops and meetings                                                                           | S-01/S-02, `confirmed-request` / `client-concept`                      | Presented as the primary positioning; individual setup and equipment remain open                                                                                                        |
| Handwerksbetriebe, Versicherungen, Immobilienmakler, Steuerberater, Vereine, Volkshochschule, Yoga-/Gesundheitskurse | S-02, `client-concept`                                                 | Used as intended audiences, not as existing customers or references                                                                                                                     |
| Birthdays, Jugendweihe, Einschulung, Klassentreffen, Trauerkaffee and company events                                 | S-02, `client-concept`                                                 | Used as planned event types, not as completed bookings                                                                                                                                  |
| Cooking evenings and wine tastings                                                                                   | S-02, `client-concept`                                                 | Explicitly labelled as a possible future format                                                                                                                                         |
| Weekend breakfast/brunch, coffee, cake and events                                                                    | S-01/S-02, `confirmed-request` / `client-concept`                      | No dishes, suppliers, prices or opening hours are invented                                                                                                                              |
| Buffets and food options for seminars/events                                                                         | S-09, `draft`                                                          | Direction for later menu work; no concrete package or availability is promised                                                                                                          |
| Six dishes and reference prices on `/speisekarte` plus three-item homepage preview                                   | S-11, `user-project-approved` / `draft`                                | Imported into Payload for `/speisekarte`. The initial three-item homepage preview remains local. The selection is shown as `Vorläufige Auswahl` until client approval.                  |
| Food posters and short clips on `/speisekarte` and in the homepage preview                                           | S-11, `illustrative-menu-media`                                        | Every poster is labelled `Beispielabbildung`; media does not prove the later Kaffeehaus presentation or availability                                                                    |
| Cyclists as a weekend audience                                                                                       | S-02, `client-concept`                                                 | Described generically; no unconfirmed claim such as `direkt an der Saale` is used                                                                                                       |
| Saal, bar, kitchen area and courtyard                                                                                | S-04/S-10, `client-demo-approved` / `enhanced-visualization`           | Areas derive from the original photographs; enhanced views are visibly labelled and do not prove the future finish                                                                      |
| Event planner, inquiry and personal viewing flow                                                                     | S-03 plus SaaleWeb editorial proposal, `draft`                         | Three-step planner transfers allowlisted choices into the inquiry; validated requests can be delivered by SMTP, but no booking, availability promise or database persistence is created |
| Public product voice and spring 2027 availability                                                                    | S-01/S-06, `confirmed-request` / editorial direction                   | Venue presented as an established offer while retaining the spring 2027 boundary                                                                                                        |
| Four editorial pages in Payload                                                                                      | Existing typed `src/content/pages.ts` and S-10 visualizations          | The initial import preserves the existing copy, qualifications and image disclosures at the original URLs. New CMS entries follow the same editorial rules.                             |
| Editor-uploaded editorial images                                                                                     | Uploaded by the site editor, with alternative text supplied in Payload | The image surface retains the `Visualisierung` disclosure. The person publishing selects material for which the project has permission.                                                 |
| Editor-uploaded images on `/speisekarte`                                                                             | Uploaded by the site editor through the same Payload media library     | Food images retain the `Beispielabbildung` label. The editor selects material for which the project has permission.                                                                     |

## Opening news banner

The article uses the planned 1 March 2027 date and the user-provided offer for the first five customers with binding bookings (S-12). The public copy states that the individually agreed discount can be up to 30%. Capacity and venue positioning use S-01 and S-02. The article is published to the local demonstration environment.

The cover was generated with the built-in ImageGen tool (S-13) and encoded as WebP at `public/images/news/eroeffnung-maerz-2027.webp`. The asset manifest records its dimensions and SHA-256. The article and archive label it `KI-Visualisierung`.

> Use case: ads-marketing. Create a landscape editorial website banner for the planned March opening of Kaffeehaus Meuschau, a German seminar and events venue. A photorealistic concept still life of a warm, refined reception: an oak meeting table, a simple white coffee service, plain notebooks and a few restrained spring branches, with arranged chairs against a softly out-of-focus brick-and-plaster interior. Warm early-spring daylight, muted copper and charcoal, tactile natural finishes, understated architectural photography. Frame a wide composition for a 16:9 crop, with the objects comfortably inside the central area. This is a conceptual illustration rather than a documentary depiction of the actual premises. No people, no readable text, numbers, logos or watermark.
