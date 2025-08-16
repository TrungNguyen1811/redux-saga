import { all } from 'redux-saga/effects'

import { blogsSaga } from '../saga/Blogs/blogs.saga'
import { todosSaga } from '../saga/Todos/todos.saga'

export default function* rootSaga() {
  yield all([blogsSaga(), todosSaga()])
}
