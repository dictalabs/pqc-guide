# Branding

Branding puts your organization's name, accent color, logo and footer on the reports the platform generates. Partners and consultants use it to deliver reports under their own name, or prepared for a specific client.

## Accessing Branding

From the sidebar, select **Settings**, then the **Branding** tab.

- **Required permission:** `branding.update`. The tab is shown only to users with this permission.

![Branding](../assets/img/admin-guide/settings--branding.png)

Branding is a single setting for the whole installation, not per user. It applies to:

- the **Crypto inventory**, **Quantum risk and action plan** and per-pack **Report (PDF)** on the [Compliance](../compliance.md) page;
- the **Compliance PDF** of a scan report;
- remediation plan PDFs;
- every report in the **Assessment package**.

## Branding fields

| Field | Example / notes |
|---|---|
| **Organisation name** | *Acme Security Consulting* — up to 120 characters. Shown in the report subtitle and footer. |
| **Accent colour** | `#0b3954` (the default). Use the color picker or type a six-digit hex value. Colors the report title and header line. |
| **Footer text** | *Confidential – prepared for Example Bank* — up to 200 characters. Printed at the bottom of every page. |
| **Logo (PNG or JPEG, max 512 KB)** | Shown at the top right of the report title. SVG and other formats are not accepted. |

The **Report header preview** on the right shows how the title, accent color, logo, organization name and footer will look as you type.

## Set up branding

1. Enter the **Organisation name**.
2. Pick the **Accent colour**, or type it, for example `#1f6f43`.
3. Enter the **Footer text**.
4. Under **Logo**, choose a PNG or JPEG file. The preview updates immediately.
5. Select **Save branding**.

The message *Branding saved — New reports use it from now on.* confirms the change. Reports are generated when you download them, so every download after saving carries the new branding.

!!! note "Logo requirements"
    The logo must be a PNG or JPEG of at most 512 KB, and between 8 and 4096 pixels wide and high. Files that cannot be read as an image are rejected with a message explaining why.

!!! warning "Invalid color"
    The color must be a hex value such as `#0b3954`. Otherwise saving is refused with *The colour must look like #0b3954.*

## Remove the logo

Select **Remove logo**, then **Save branding**. Reports are then produced without a logo; the other branding stays.

## Good practice

- Before each client engagement, set the footer to name the client, for example *Confidential – prepared for &lt;client&gt;*.
- Use a logo with a transparent or white background; it is printed on a white page.
- Download one report after saving to check the result before sending the [assessment package](../compliance.md#assessment-package).

## Next step

See [Reports & Exports](../reports.md) for every report and export the platform produces.
