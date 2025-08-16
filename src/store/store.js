import { createStore, applyMiddleware, compose } from 'redux'
import createSagaMiddleware from 'redux-saga'

import reducer from './rootReducer'
import rootSaga from './rootSaga'

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
const sagaMiddleware = createSagaMiddleware()

// reducer để quản lý state
const store = createStore(
  reducer(),
  composeEnhancers(applyMiddleware(sagaMiddleware))
)

// rootSaga để quản lý action
sagaMiddleware.run(rootSaga)
export default store
