// import { Request, Response, NextFunction } from "express";
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// async function createAnswer(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   const { answer, questionId } = req.body;
//   try {
//     if (!answer || !questionId) {
//       return res.status(400).send({
//         msg: "Missing required fields",
//         error: "answer, questionId are required fields",
//       });
//     }

//     await prisma.answer
//       .create({
//         data: {
//           answer,
//           question: {
//             connect: {
//               id: questionId,
//             },
//           },
//         },
//       })
//       .then((response: any) => {
//         console.log(response);
//         return res.status(200).send(response);
//       })
//       .catch((err: any) => {
//         console.log(err);
//         return res
//           .status(500)
//           .send({ msg: "Error creating answer", error: err });
//       });
//   } catch (error) {
//     console.error(error);
//     return res
//       .status(500)
//       .send({ msg: "Error creating answer", error: error });
//   }
// }

// async function getAllAnswers(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   const { questionId } = req.body;
//   try {
//     if (!questionId) {
//       return res.status(400).send({
//         msg: "Missing required fields",
//         error: "questionId is a required field",
//       });
//     }

//     await prisma.answer
//       .findMany({
//         where: {
//           questionId: questionId,
//         },
//       })
//       .then((response: any) => {
//         console.log(response);
//         return res.status(200).send(response);
//       })
//       .catch((err: any) => {
//         console.log(err);
//         return res
//           .status(500)
//           .send({ msg: "Error getting answers", error: err });
//       });
//   } catch (error) {
//     console.error(error);
//     return res
//       .status(500)
//       .send({ msg: "Error getting answers", error: error });
//   }
// }

// async function deleteAnswer(
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   const { answerId } = req.body;
//   try {
//     if (!answerId) {
//       return res.status(400).send({
//         msg: "Missing required fields",
//         error: "answerId is a required field",
//       });
//     }

//     await prisma.answer
//       .delete({
//         where: {
//           id: answerId,
//         },
//       })
//       .then((response: any) => {
//         console.log(response);
//         return res.status(200).send(response);
//       })
//       .catch((err: any) => {
//         console.log(err);
//         return res
//           .status(500)
//           .send({ msg: "Error deleting answer", error: err });
//       });
//   } catch (error) {
//     console.error(error);
//     return res
//       .status(500)
//       .send({ msg: "Error deleting answer", error: error });
//   }
// }

// export default { createAnswer, getAllAnswers, deleteAnswer };