import Papa from 'papaparse/papaparse.min.js';

export default defineEventHandler(async (event) => {
  try {
    /* ------------------ READ FORM DATA ------------------ */
    const formData = await readMultipartFormData(event);
    const fileItem = formData?.find((i) => i.name === 'file');

    if (!fileItem) {
      throw createError({
        statusCode: 400,
        statusMessage: 'No file uploaded'
      });
    }

    /* ------------------ PARSE CSV ------------------ */
    const csvString = fileItem.data.toString('utf-8');

    const result = Papa.parse(csvString, {
      header: true,
      skipEmptyLines: true
    });

    /* ------------------ EXTRACT COLUMNS ONLY ------------------ */
    const columns =
      result.meta?.fields ??
      (result.data?.[0] ? Object.keys(result.data[0]) : []);

    return {
      success: true,
      columns
    };

  } catch (error) {
    return createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || error.message
    });
  }
});
