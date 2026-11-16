import { ExternalLink } from '@utahdts/utah-design-system';
import { Link } from 'react-router-dom';
import { pageUrls } from '../../routing/pageUrls';

export function GISDocumentation() {
  return (
    <div className="documentation-content">
      <h1 id="h1-top">GIS (Geographic Information System) Accessibility</h1>
      <hr />
      <h2 id="section-labels" className="mt-spacing mb-spacing">Labels, Typography, Text, Alt-Text</h2>
      <ul>
        <li>
          <strong>Label Legibility.</strong> Ensure labels have a halo (glow) to
          separate them from the background and are at a minimum size of 12pt (16px) for readability.
        </li>
        <li>
          <strong>Minimum Pixel Buffer.</strong> Maintain a minimum buffer zone of 8px to 16px
          of whitespace between adjacent text label bounding boxes.
        </li>
        <li>
          <strong>Label Collisions & De-cluttering.</strong> Interactive maps must employ
          automated label collision rules (e.g., conflict detection/label decluttering).
        </li>
        <li>
          <strong>Alt Text Requirements.</strong> All meaningful images have alt text; decorative
          images have a null alt attribute (e.g.  alt="").
        </li>
        <li>
          <strong>Heading Structure.</strong> Only one <code>h1</code> per page; headings follow a logical nested order
          ( <code>h1, h2, h3, h4, etc</code>).
        </li>
        <li>
          <strong>Contrast Ratio.</strong> Text and symbols meets the minimum ratio of <code>4.5:1</code> (<code>3:1</code> for large text).
          <ul>
            <li><code>4.5:1</code> - Normal size text: 14px - 23px</li>
            <li><code>3:1</code> - Large text: 19px+ Bold, 24px+</li>
            <li><code>3:1</code> - Buttons or other interactive element boundaries</li>
          </ul>
        </li>
        <li>
          <strong>Accessible Buttons.</strong> For non-text buttons (like icons)
          it is generally more robust to add hidden text to the icon button. e.g.:
          <code>&lt;span class="visually-hidden"&gt;button text&lt;/span&gt;</code>.
        </li>
        <li>
          <strong>Printed labels.</strong> The minimum font size for printed labels should be 6pt,
          and the minimum font size for explanatory text should be 12pt (or 16px).
          For inset maps, keep labels at least 6pt. If labels must be smaller, consider creating a standalone,
          full-sized map or providing a human contact for assistance.
        </li>
      </ul>
      <h2 id="section-colors" className="mt-spacing mb-spacing">Colors</h2>
      <ul>
        <li>
          <strong>Color-Blind Safe Symbology.</strong> Use color ramps that are discernible by those with
          Color Vision Deficiency (CVD). Further guidance is available in this ArcGIS Blog post,
          titled <ExternalLink href="https://www.esri.com/arcgis-blog/products/arcgis-pro/mapping/designing-maps-for-colorblind-readability">Designing Maps for Colorblind Readability</ExternalLink>.
        </li>
        <li>
          <strong>Redundancy (Shape + Color).</strong> Don't rely on color alone to convey meaning.
          Use different shapes (circles vs. squares) or patterns (solid vs. hatched) to distinguish categories.
        </li>
        <li>
          <strong>Tools & Resources.</strong> see the <a href="#section-resources">Resources section</a> for tools and extensions to
          assist with color-blind safe accessibility requirements.
        </li>
      </ul>
      <h2 id="section-navigation" className="mt-spacing mb-spacing">Navigation</h2>
      <ul>
        <li>
          <strong>Focus Indicators.</strong> In Experience Builder, ensure the "Focus Indicator"
          is enabled and uses a high-contrast color (e.g., bright orange or blue)
          so keyboard users can see where they are. If you customize the color of the focus
          indicator it must maintain a <code>3:1</code> contrast ratio.
        </li>
        <li>
          <strong>Skip to Content.</strong> For Dashboards, ensure a "Skip to Content" button
          is enabled to allow users to bypass the header and jump straight to the map or legend.
        </li>
        <li>
          <strong>Widget Tab Order.</strong> Verify that the tab order follows a logical path
          (usually Header → Sidebar/Filters → Map → Legend → Table).
          <ul>
            <li>
              Utilize ExB settings like{" "}
              <ExternalLink href="https://doc.arcgis.com/en/experience-builder/latest/get-started/accessibility.htm#:~:text=A11Y%20button">"Auto-calculate element tab orders in fixed layouts"</ExternalLink>{" "}
              to ensure a consistent experience for the user.
            </li>
          </ul>
        </li>
        <li>
          <strong>No Hover-Only Info.</strong> Ensure that critical information isn't only visible on mouse-hover.
          Info must be accessible via click or keyboard "Enter."
        </li>
      </ul>
      <h2 id="section-cartography" className="mt-spacing mb-spacing">Cartography</h2>
      <ul>
        <li>
          <strong>High-Contrast Basemap.</strong>{" "}
          For maps with heavy data overlays, use the{" "}
          <ExternalLink href="https://utah.maps.arcgis.com/home/item.html?id=2ce710cbb88f4981bb517c255f638ff4#overview">Grayscale Enhanced Contrast Map</ExternalLink>.{" "}
          to ensure data points stand out.
          Depending on the subject matter of the map, the <ExternalLink href="https://www.arcgis.com/home/item.html?id=3582b744bba84668b52a16b0b6942544#overview">Human Geography
            basemap</ExternalLink> is also an option.
          In either case, these basemaps should be offered as alternatives to the default basemap.
          Where possible, include instructions that inform the user how to switch basemaps.
          These instructions can be added above the map if it is embedded within a website.
          Alternatively they can be added to the Details or Splash screen within the app itself.
        </li>
        <li>
          <strong>Casing on borders.</strong> To distinguish boundaries between adjacent polygons
          (such as zoning areas where red and green might conflict for colorblind users){" "}
          <ExternalLink href="https://www.esri.com/arcgis-blog/products/arcgis-pro/mapping/make-lines-legible-and-pop-with-casing">use alternating dark-light-dark borders</ExternalLink>.
        </li>
        <li>
          <strong>Color-Blind Safe Symbology.</strong> Use color ramps that are discernible by those with Color Vision Deficiency (CVD).
        </li>
        <li>
          <strong>Redundancy (Shape + Pattern).</strong> Don't rely on color alone to convey meaning.
          Use different shapes (circles vs. squares) or patterns (solid vs. hatched) to distinguish categories.
        </li>
        <li>
          <strong>Alternative Data View.</strong> Every interactive map must include an alternative way to access the data,
          such as an Attribute Table widget or a link to download the CSV/GeoJSON.
        </li>
        <li>
          <strong>Descriptive "Alt Text".</strong> Provide a general summary of the map and its purpose
          (e.g., "Map showing the density of 2026 road construction projects in the downtown district, with highest concentration on Main St.").
        </li>
        <li>
          <strong>Pop-up Optimization.</strong> Remove "junk" fields from pop-ups (like ObjectIDs).
          Use "Custom Attribute Displays" to create a readable sentence rather than a raw list of table headers.
          The “Usability Guidance” section includes additional information about <Link to={pageUrls.popups + "#section-accessibility"}>Popup positioning</Link>.
        </li>
      </ul>
      <h2 id="section-contact" className="mt-spacing mb-spacing">Accessibility Contact Information</h2>
      <p>
        Meeting every single accessibility requirement can be challenging across complex spatial data and map layouts.
        Always include clear contact details (such as an email address or feedback form) on published maps and applications
        so users can easily report accessibility barriers or request assistance.
      </p>
      <h2 id="section-resources" className="mt-spacing mb-spacing">Resources</h2>
      <ul>
        <li><ExternalLink href="https://www.esri.com/en-us/accessibility/resources">Esri Accessibility Resources</ExternalLink></li>
        <li>
          <ExternalLink href="https://www.esri.com/arcgis-blog/tag/accessibility">Esri Accessibility Articles/Blog posts</ExternalLink>
          <ul>
            <li><ExternalLink href="https://www.esri.com/arcgis-blog/products/instant-apps/mapping/accessibility-essentials-for-gis-and-mapping">Accessibility essentials for GIS and mapping</ExternalLink></li>
            <li><ExternalLink href="https://www.arcgis.com/apps/instant/portfolio/index.html?appid=971806b59e5f41e3afda1145dc7f6fba">Designing web apps for accessibility</ExternalLink></li>
            <li><ExternalLink href="https://www.esri.com/arcgis-blog/products/arcgis-pro/mapping/designing-maps-for-colorblind-readability">Designing Maps for Colorblind Readability</ExternalLink></li>
            <li><ExternalLink href="https://www.esri.com/arcgis-blog/products/arcgis-pro/mapping/make-lines-legible-and-pop-with-casing">Make lines legible, and POP, with casing</ExternalLink></li>
          </ul>
        </li>
        <li>
          Experience Builder
          <ul>
            <li><ExternalLink href="https://community.esri.com/t5/arcgis-experience-builder-blog/accessibility-best-practices-for-arcgis-experience/ba-p/1300778">Accessibility best practices for Experience Builder</ExternalLink></li>
            <li><ExternalLink href="https://doc.arcgis.com/en/experience-builder/latest/get-started/accessibility.htm">Accessibility - ArcGIS Experience Builder</ExternalLink></li>
            <li><ExternalLink href="https://doc.arcgis.com/en/experience-builder/latest/configure-widgets/table-widget.htm">Configuring the Table widget</ExternalLink></li>
          </ul>
        </li>
        <li>
          Instant App
          <ul>
            <li><ExternalLink href="https://doc.arcgis.com/en/instant-apps/latest/customize/interactivity-settings.htm">Modifying interactivity settings</ExternalLink></li>
          </ul>
        </li>
        <li>
          <ExternalLink href="https://developers.arcgis.com/javascript/latest/visualization/symbols-color-ramps/esri-color-ramps/">Esri Color Ramps</ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://chromewebstore.google.com/detail/color-contrast-checker/gbfgefkhkofclanlcgnhlbmfgjjomock?hl=en">Color Contrast Checker</ExternalLink> - allows for the
          evaluation of websites based on low vision, color blindness, and vision impairments regulating contrast and brightness levels.
        </li>
        <li>
          <ExternalLink href="https://chromewebstore.google.com/detail/colorblindly/floniaahmccleoclneebhhmnjgdfijgg?hl=en">Colorblindly</ExternalLink> - helps developers create websites for the people with colorblindness by allowing them to simulate the experience those users have on websites.
        </li>
        <li>
          <ExternalLink href="https://wave.webaim.org/">WAVE Web Accessibility Evaluation Tool</ExternalLink> - provides evaluation tools that help authors make their web content more accessible to individuals with disabilities.
          WAVE can identify many accessibility and Web Content Accessibility Guideline (WCAG) errors,
          but also facilitates human evaluation of web content.
        </li>
      </ul>
    </div>
  )
}
