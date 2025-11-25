import { CreateBookDTO } from "../dtos/book.dtos";
import { Book } from "../types/book.types";
import { IBookRepository, BookRepository } from "../repositories/book.repository";
import { response } from "express";

// service: middlepart/ bussiness logic haru yaha huncha


let bookRepository: IBookRepository = new BookRepository();

export class BookService {
    createBook(book: CreateBookDTO
    ) {
        // business logic
        const exist = bookRepository.findBookById(book.id);
        if (exist) {
            throw new Error("Book id already exists");
        }
        const newBook: Book = {
            id: book.id,
            title: book.title
        };
        let created: Book = bookRepository.creteBook(newBook);
        // latter transform/map
        // ...
        return created;
    }



    getAllBooks(): Book[] {
        // transform data / business logic
        let response: Book[] = bookRepository
            .getBooks()
            .map(
                (book) => {
                    return {
                        ...book,
                        title: book.title.toUpperCase()
                    }
                }
            );
        return response;
    }

}