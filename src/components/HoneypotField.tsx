/**
 * An off-screen "company" field that people never see or tab to. Bots that fill
 * every input fill it too, and the Worker quietly drops those submissions.
 */
const HoneypotField = () => (
  <div
    aria-hidden="true"
    style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
  >
    <label>
      Company
      <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
    </label>
  </div>
);

export default HoneypotField;
