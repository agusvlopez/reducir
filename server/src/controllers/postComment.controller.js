import { getUserInfo } from "../services/userInfo.service.js";
import { ValidationError } from "../errors/ValidationError.js";
import { PostCommentService } from "../services/postComment.service.js";

export class PostCommentController {
  static async create(req, res) {
    const { postId, userId, content, parentCommentId } = req.body;

    try {
      const userInfo = await getUserInfo(req.user.id);
      const comment = await PostCommentService.create({
        postId,
        userId,
        userInfo,
        content,
        parentCommentId
      });
      res.status(201).json(comment);
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ message: 'Error inesperado' });
    }
  }

  static async delete(req, res) {
    const { id } = req.params;

    try {
      const comment = await PostCommentService.findById({ id });
      if (!comment) {
        return res.status(404).json({ error: 'Comentario no encontrado' });
      }
      if (comment.userId.toString() !== req.user.id) {
        return res.status(403).json({ message: 'No tenés permiso para realizar esta acción.' });
      }

      await PostCommentService.delete({ id });
      res.sendStatus(204);
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ message: 'Error inesperado' });
    }
  }

  static async findById(req, res) {
    const { id } = req.params;

    try {
      const comment = await PostCommentService.findById({ id });
      res.status(200).json(comment);
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ message: 'Error inesperado' });
    }
  }

  static async findByPostId(req, res) {
    const { postId } = req.params;

    try {
      const comments = await PostCommentService.findByPostId({ postId });
      res.status(200).json(comments);
    } catch (error) {
      if (error instanceof ValidationError) {
        return res.status(400).json({ error: error.message });
      }
      return res.status(500).json({ message: 'Error inesperado' });      
    }
  }
}