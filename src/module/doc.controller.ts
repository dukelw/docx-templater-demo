import { Controller, Post, Body, Res } from '@nestjs/common';
import { DocService } from './doc.service';
import { Response } from 'express';

@Controller('doc')
export class DocController {
  constructor(private readonly docService: DocService) {}

  @Post('download')
  download(@Body() data: any, @Res() res: Response) {
    const buffer = this.docService.generateDoc(data);

    res.set({
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': 'attachment; filename=output.docx',
    });

    res.send(buffer);
  }
}
