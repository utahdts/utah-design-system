import { Link } from 'react-router-dom';
import { pageUrls } from '../../../routing/pageUrls';
import { StaticExample } from '../../../staticExamples/StaticExample';
import { DemoHeaderBanner } from '../../../demo/DemoHeaderBanner';
import { SettingsDocumentation } from '../documentation/SettingsDocumentation';
import { documentationTypes } from '../../../../enums/documentationTypes';
import { TableCell, TableRow } from '@utahdts/utah-design-system';

export function HeaderBannerPattern() {
  return (
    <div className="documentation-content">
      <h1 id="h1-top">Header Banner</h1>
      <p className="lead-in">
        A header banner is a way to notify users of critical information.
        It is typically displayed on top of the page and affects an entire site.
      </p>

      <hr />

      <h2 id="section-example">Examples</h2>
      <StaticExample
        renderedExample={<DemoHeaderBanner />}
      />

      <h2 id="section-guidance" className="mb-spacing mt-spacing">Guidance</h2>
      <h3 id="section-when-to-use">When to use</h3>
      <ul className="mb-spacing">
        <li>
          <strong>System wide.</strong> When information needs to be communicated to all users,
          regardless of what page they are viewing.
        </li>
        <li>
          <strong>High-priority.</strong> When the information is critical such as a crisis,
          upcoming closure, or anything causing potential disruption of service.
        </li>
      </ul>

      <h3 id="section-when-to-use-something-else">When to use something else</h3>
      <ul className="mb-spacing">
        <li>
          <strong>Fatigue.</strong> Refrain from using header banners repeatedly. Overuse can cause banner fatigue.
        </li>
        <li>
          <strong>Content.</strong> Do not use a header banner to communicate minor information or as a way to simply highlight content.
        </li>
      </ul>

      <h3 id="section-usability">Usability guidance</h3>
      <ul className="mb-spacing">
        <li>
          <strong>Length.</strong> Keep the content of the banner concise and straightforward. Usually under 140 characters.
        </li>
        <li>
          <strong>Link.</strong> A single link can be present. Be as descriptive as possible: avoid generic language.
          See <Link to={`${pageUrls.links}#section-usability`}>Link’s Usability guidance section</Link>.
        </li>
        <li>
          <strong>Dismissable.</strong> Once dismissed, the banner should not reappear for at least 48 hours.
        </li>
        <li>
          <strong>Color.</strong>Do not rely on color alone to convey meaning.
          See <Link to={`${pageUrls.accessibility}#section-limited-vision`}>General vision guidelines</Link>.
        </li>
        <li>
          <strong>Placement.</strong> A single banner can be displayed above the Utah Header at a time.
          If so, it must be placed before the <Link to={pageUrls.skipLink}>Skip Link</Link> so that screen reader users encounter it first.
          Up to three banners can be displayed below the Utah Header.
        </li>
      </ul>

      <h3 id="section-accessibility" className="mb-spacing">Accessibility</h3>
      <h4 id="section-contrast">Contrast</h4>
      <ul className="mb-spacing">
        <li>Text within the banner must maintain a <code>4.5:1</code> contrast ratio.</li>
        <li>For more information about links accessibility, consult the <Link to={pageUrls.links}>Links</Link> documentation.</li>
      </ul>

      <h2 id="section-config">Settings</h2>
      <div className="documentation-content--small-text static-example static-example--blank">
        <SettingsDocumentation className="static-example__component-wrapper" type={documentationTypes.PROPS}>
          <TableRow>
            <TableCell>
              <code className="primary-color">title</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>string</code>
                <span> | </span>
                <code>undefined</code>
              </div>
            </TableCell>
            <TableCell>undefined</TableCell>
            <TableCell>
              The title of the banner.
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">message</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>string</code>
              </div>
            </TableCell>
            <TableCell><i>required</i></TableCell>
            <TableCell>
              The content of the banner. Try to keep it short (under 140 characters).
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">link</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>string</code>
                <span> | </span>
                <code>undefined</code>
              </div>
            </TableCell>
            <TableCell>undefined</TableCell>
            <TableCell>
              The URL of the link.
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">linkText</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>string</code>
                <span> | </span>
                <code>undefined</code>
              </div>
            </TableCell>
            <TableCell>undefined</TableCell>
            <TableCell>
              The text of the link. e.g. "Learn more"
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">backgroundColor</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>"red"</code>
                <span> | </span>
                <code>"orange"</code>
                <span> | </span>
                <code>"yellow"</code>
                <span> | </span>
                <code>"green"</code>
                <span> | </span>
                <code>"blue"</code>
                <span> | </span>
                <code>"navy"</code>
                <span> | </span>
                <code>"white"</code>
                <span> | </span>
                <code>"black"</code>
              </div>
            </TableCell>
            <TableCell><code>"white"</code></TableCell>
            <TableCell>
              The background color used for the banner. The text color will change accordingly.
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">icon</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>"warning"</code>
                <span> | </span>
                <code>"info"</code>
                <span> | </span>
                <code>"alert"</code>
                <span> | </span>
                <code>"help"</code>
                <span> | </span>
                <code>undefined</code>
              </div>
            </TableCell>
            <TableCell>undefined</TableCell>
            <TableCell>
              An <Link to={pageUrls.icons}>icon</Link> can be added. It will be displayed before the title and message.
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">placement</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>"above"</code>
                <span> | </span>
                <code>"below"</code>
              </div>
            </TableCell>
            <TableCell><code>"above"</code></TableCell>
            <TableCell>
              The position of the banner. Can be displayed before the header or below the main menu.<br/>
              <b>Note</b>: "above" will place the banner before the <Link to={pageUrls.skipLink}>Skip Link</Link>.
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <code className="primary-color">id</code>
            </TableCell>
            <TableCell>
              <div className="props-code-wrapper">
                <code>string</code>
              </div>
            </TableCell>
            <TableCell><i>required</i></TableCell>
            <TableCell>
              An id to put on the banner.
              This will also be used to ensure the banner is functioning properly. Needs to be unique.
            </TableCell>
          </TableRow>
        </SettingsDocumentation>
      </div>
    </div>
  )
}
