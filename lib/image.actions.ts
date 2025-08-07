'use server'
import {AddImageParams, UpdateImageParams} from "@/types";
import {handleError} from "@/lib/utils";
import {revalidatePath} from "next/cache";
import prismadb from "@/lib/database/prismadb";
import {redirect} from "next/navigation";

export const addImage = async ({ image, userId, path }: AddImageParams) => {
  try {
    const author = await prismadb.user.findUnique({
      where: {
        userId: userId,
      }
    })

    if (!author) throw new Error("User does not exist");

    const newImage = await prismadb.image.create({
      data: {
        ...image,
        authorId: author.userId
      }
    })

    revalidatePath(path);

    return JSON.parse(JSON.stringify(newImage));
  } catch (error) {
    handleError((error))
  }
}

export const updateImage = async ({ image, userId, path }: UpdateImageParams) => {
  try {
    const imageToUpdate = await prismadb.image.findUnique({
      where: {
        id: image._id
      }
    })

    if (!imageToUpdate || imageToUpdate.authorId !== userId) throw new Error("Image not found");

    const updatedImage = await prismadb.image.update({
      where: {
        id: imageToUpdate.id
      },
      data: {
        ...image
      }
    })

    revalidatePath(path);

    return JSON.parse(JSON.stringify({ image: updatedImage, id: imageToUpdate.id}));
  } catch (error) {
    handleError((error))
  }
}

export const deleteImage = async (imageId: string) => {
  try {
    await prismadb.image.delete({
      where: {
        id: imageId
      }
    })
  } catch (error) {
    handleError((error))
  } finally {
    redirect('/dashboard');
  }
}

export const getImageById = async (imageId: string) => {
  try {
    const image = await prismadb.image.findUnique({
      where: {
        id: imageId
      }
    })

    if (!image) throw new Error("Image not found");

    return JSON.parse(JSON.stringify(image));
  } catch (error) {
    handleError((error))
  }
}

