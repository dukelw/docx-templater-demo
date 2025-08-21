import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

@Injectable()
export class DocService {
  async generateDoc(data: any): Promise<Buffer> {
    // Load template
    const templatePath = path.join(
      process.cwd(),
      'src',
      'templates',
      'template.docx',
    );
    const content = fs.readFileSync(templatePath, 'binary');
    const zip = new PizZip(content);

    // Khởi tạo docxtemplater với options
    const doc = new Docxtemplater(zip, {
      paragraphLoop: true,
      linebreaks: true,
    });

    // Xử lý check cho gender
    const processedData = {
      ...data,
      maleCheck: data.gender === 'male' ? '☑' : '☐',
      femaleCheck: data.gender === 'female' ? '☑' : '☐',
    };

    try {
      // Truyền dữ liệu trực tiếp vào renderAsync
      await doc.renderAsync(processedData);
    } catch (error) {
      console.error(JSON.stringify({ error }));
      throw error;
    }

    // Lấy buffer của file docx
    const buf = doc.toBuffer();

    const outputDir = path.join(process.cwd(), 'src', 'outputs');

    // Nếu chưa có thư mục thì tạo
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, 'result.docx');
    fs.writeFileSync(outputPath, buf);

    console.log('File đã tạo ở:', outputPath);

    return buf;
  }
}
