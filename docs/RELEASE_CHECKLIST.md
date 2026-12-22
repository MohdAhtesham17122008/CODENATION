# Release readiness checklist

- [ ] Review the diff and confirm no unrelated files changed.
- [ ] Run `npm ci` from a clean checkout.
- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Smoke-test dashboard, navigation and key forms.
- [ ] Check responsive layout and keyboard focus.
- [ ] Verify live versus fallback weather labels.
- [ ] Verify database policies in the target environment.
- [ ] Confirm no credentials, private notes or real personal data are committed.
- [ ] Confirm prototype limitations are represented accurately in demo material.
- [ ] Record known issues and rollback steps.