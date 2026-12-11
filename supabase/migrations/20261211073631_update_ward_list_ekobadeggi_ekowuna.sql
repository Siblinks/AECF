/*
# Update Agaie LGA ward list (Ekobadeggi and Ekowuna replace Kintako and Kintifi)

1. Summary
The canonical ward list for Agaie LGA has been corrected by the community
administrator. Kintako and Kintifi are districts, not wards, and two wards
were missing from the list.

2. Modified tables
- `wards`: two rows renamed in place, keeping their IDs so every registered
  member, project, and other record linked to them stays intact:
  - "Kintako" -> "Ekobadeggi" (its 1 linked member now belongs to Ekobadeggi)
  - "Kintifi" -> "Ekowuna" (its 1 linked member now belongs to Ekowuna)

3. Resulting canonical ward list (11 wards, title case, matching the
   existing display convention; the site renders them without a "WARD"
   suffix):
   Baro, Boku, Dauaci, Ekobadeggi, Ekossa, Ekowugi, Ekowuna, Etsugaie,
   Kutiriko, Magaji, Tagagi

4. Security
- No RLS, policy, or grant changes. This is a data-only correction.

5. Notes
- No rows are deleted; renaming preserves all foreign-key references
  (indigenes.ward_id, projects.ward_id, etc.).
- Safe to re-run: each UPDATE is guarded by an existence check.
*/

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM wards WHERE name = 'Kintako') THEN
    UPDATE wards SET name = 'Ekobadeggi' WHERE name = 'Kintako';
  END IF;
  IF EXISTS (SELECT 1 FROM wards WHERE name = 'Kintifi') THEN
    UPDATE wards SET name = 'Ekowuna' WHERE name = 'Kintifi';
  END IF;
END $$;
