import { createBrowserRouter } from 'react-router-dom'
import BlogsContainer from '../containers/Blogs.container'
import Todo from '../containers/Todos.container'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <BlogsContainer />,
    children: [
      {
        path: '/todo',
        element: <Todo />,
      },
    ],
  },
])
