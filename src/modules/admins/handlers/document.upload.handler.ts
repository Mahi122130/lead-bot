import { BotContext } from "../../../infrasatructure/telegram/telegram.context";
import { AdminUploadService } from "../services/AdminUpload.service";
import { CourseDayModel } from "../../courses/models/CourseDay.model";

const uploadService = new AdminUploadService();

export async function documentUploadHandler(
    ctx: BotContext
) {

    const telegramId = ctx.from?.id;

    if (!telegramId) {
        return;
    }

    const day = uploadService.getDay(telegramId);

    if (!day) {

        await ctx.reply(
            "No upload session found. Please choose a course day first."
        );

        return;
    }

    if (
        !ctx.message ||
        !("document" in ctx.message)
    ) {

        await ctx.reply(
            "Please upload a PDF, DOCX, PPTX or XLSX document."
        );

        return;
    }

    const file = ctx.message.document;

    const fileName = file.file_name ?? "";

    const extension = fileName.toLowerCase();

    let type: "PDF" | "DOCX" | "PPTX" | "XLSX";

    if (extension.endsWith(".pdf")) {
        type = "PDF";
    }
    else if (extension.endsWith(".docx")) {
        type = "DOCX";
    }
    else if (extension.endsWith(".pptx")) {
        type = "PPTX";
    }
    else if (extension.endsWith(".xlsx")) {
        type = "XLSX";
    }
    else {

        await ctx.reply(
            "❌ Unsupported file type.\n\nOnly PDF, DOCX, PPTX and XLSX are allowed."
        );

        return;

    }

    await CourseDayModel.findOneAndUpdate(

        {
            dayNumber: day
        },

        {
            dayNumber: day,
            title: `Real Estate Training Day ${day}`,
            telegramFileId: file.file_id,
            documentType: type,
            uploadedBy: telegramId
        },

        {
            upsert: true,
            new: true
        }

    );

    uploadService.remove(telegramId);

    await ctx.reply(
`
✅ Document uploaded successfully

📚 Day ${day}

📄 ${fileName}
`
    );

}