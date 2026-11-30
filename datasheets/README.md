# Quantum MMIC datasheets

Upload customer-facing PDFs to this folder using GitHub's **Add file → Upload files**. PDFs uploaded here are public.

In the repository's root, edit `catalog.js`. Set the matching product's `datasheet` field to the exact PDF filename, including its capitalization and extension. Use letters, numbers, spaces, hyphens, underscores, and periods in PDF names, starting with a letter or number.

For example, if a product has the part number `YOUR-PART-NUMBER`, upload `YOUR-PART-NUMBER.pdf` here, then add `datasheet: "YOUR-PART-NUMBER.pdf"` to that product's entry. For a new part, create an entry inside the `products` array with its actual `partNumber`, `type`, `minGHz` and `maxGHz`. Use `0` for DC or `null` for an unspecified endpoint.

After publishing, search for the part number on the homepage and open **View datasheet (PDF)** to confirm it points to the right file. Omit the `datasheet` field for products without PDFs.
