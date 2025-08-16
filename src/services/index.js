import { AxiosClient } from './Axios'

const Axios = new AxiosClient(
  process.env.REACT_APP_URL_API || 'https://689c74b258a27b18087e3f83.mockapi.io'
)

export default Axios
