import { createContainer,asClass,asValue } from 'awilix'
import {User} from './models/user'
import {Book} from './models/book'
import { UserRepository } from './repositories/user.repository'
import {BookRepository} from './repositories/book.repository'
import {userService} from './serivices/user.service'
import {BookService} from './serivices/book.service'
import {UserController} from './controllers/UserController'
import {BookController} from './controllers/BookController'

const container = createContainer();

container.register({
    //Moodel
    UserModel: asValue(User),
    BookModel:asValue(Book),

  // Repositories
  userRepository: asClass(UserRepository).singleton(),
  bookRepository: asClass(BookRepository).singleton(),

  //Services
userService: asClass(userService).singleton(),
bookService: asClass(BookService).singleton()
})