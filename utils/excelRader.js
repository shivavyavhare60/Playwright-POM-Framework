const xlsx = require('xlsx');

function getExcelData(filePath, sheetName) {

    const workbook = xlsx.readFile(filePath);

    const sheet = workbook.Sheets[sheetName];

    const data = xlsx.utils.sheet_to_json(sheet);

    return data;
}

module.exports = { getExcelData };