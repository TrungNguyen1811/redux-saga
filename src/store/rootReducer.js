import { combineReducers } from 'redux'

import blogsReducer from '../saga/Blogs/blogs.reducer'
import todosReducer from '../saga/Todos/todos.reducer'

const rootReducer = () =>
  combineReducers({
    blogsReducer,
    todosReducer,
    // productsReducer
  })

export default rootReducer
