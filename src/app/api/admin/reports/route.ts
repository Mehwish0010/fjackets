import { NextRequest, NextResponse } from 'next/server';
import { client } from '@/sanity/lib/client';
import { auth } from '@/lib/adminAuth';
import ExcelJS from 'exceljs'; // Import the ExcelJS library

export async function GET(req: NextRequest) {
  try {
    const user = await auth();
    if (!user) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const reportType = searchParams.get('type');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const format = searchParams.get('format'); // 'excel' or null

    let query = '';
    let params: { [key: string]: any } = {};
    let reportData: any[] = [];
    let reportTitle = "Report";

    if (reportType === 'sales') {
      // This is a placeholder. Real sales reports would involve fetching order data.
      query = `*[_type == "product"] | order(name asc) { _id, name, price, stock }`;
      reportTitle = "Sales Report";
      reportData = await client.fetch(query);
    } else if (reportType === 'inventory') {
      query = `*[_type == "product"] | order(name asc) { _id, name, stock, inStock, sku }`;
      reportTitle = "Inventory Report";
      reportData = await client.fetch(query);
    } else {
      return NextResponse.json({ success: false, error: 'Invalid report type' }, { status: 400 });
    }

    if (format === 'excel') {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet(reportTitle);

      // Define columns based on report type
      if (reportType === 'sales') {
        worksheet.columns = [
          { header: 'Product ID', key: '_id', width: 30 },
          { header: 'Product Name', key: 'name', width: 40 },
          { header: 'Price', key: 'price', width: 15 },
          { header: 'Current Stock', key: 'stock', width: 20 },
        ];
      } else if (reportType === 'inventory') {
        worksheet.columns = [
          { header: 'Product ID', key: '_id', width: 30 },
          { header: 'Product Name', key: 'name', width: 40 },
          { header: 'SKU', key: 'sku', width: 20 },
          { header: 'Current Stock', key: 'stock', width: 20 },
          { header: 'In Stock', key: 'inStock', width: 15 },
        ];
      }

      // Add rows
      worksheet.addRows(reportData);

      // Generate Excel buffer
      const buffer = await workbook.xlsx.writeBuffer();

      // Set headers for Excel download
      const headers = new Headers();
      headers.set('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      headers.set('Content-Disposition', `attachment; filename="${reportType}-report.xlsx"`);
      headers.set('Content-Length', buffer.byteLength.toString());

      return new NextResponse(buffer, { headers });

    } else {
      // Return JSON data for display in UI
      return NextResponse.json({ success: true, data: reportData, title: reportTitle });
    }

  } catch (error: any) {
    console.error('Error generating report:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to generate report' },
      { status: 500 }
    );
  }
}
