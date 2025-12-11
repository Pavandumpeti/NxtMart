import './home.css'
import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import CategoryItems from '../CategoryItems'
import Content from '../Content'
import Footer from '../Footer'
import CategorySmItem from '../CategorySmItem'

const apiStatusConst = {
  INITIAL: 'INITIAL',
  IN_PROGRESS: 'IN_PROGRESS',
  SUCCESS: 'SUCCESS',
  FAILURE: 'FAILURE',
}

const Home = () => {
  const [productsData, setProductsData] = useState([])
  const [apiStatus, setApiStatus] = useState(apiStatusConst.INITIAL)
  const [categoryId, setCategoryId] = useState('all')

  const onChangeCategoryId = id => setCategoryId(id)

  const getProducts = async () => {
    setApiStatus(apiStatusConst.IN_PROGRESS)
    const jwtToken = Cookies.get('jwt_token')

    const response = await fetch(
      'https://apis2.ccbp.in/nxt-mart/category-list-details',
      {
        headers: {Authorization: `Bearer ${jwtToken}`},
      },
    )

    if (response.ok) {
      const data = await response.json()
      setProductsData(data.categories)
      setApiStatus(apiStatusConst.SUCCESS)
    } else {
      setApiStatus(apiStatusConst.FAILURE)
    }
  }

  useEffect(() => {
    getProducts()
  }, [])

  const renderLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#263868" height={100} width={100} />
    </div>
  )

  const renderFailure = () => (
    <div className="failure-container">
      <img
        src="https://res.cloudinary.com/dtc3rf1du/image/upload/v1718269991/nxtMart/eutnohgrrguctkbjqecr.png"
        alt="failure view"
        className="failure-img"
      />
      <h2 className="failure-head">Oops! Something Went Wrong</h2>
      <p className="failure-para">We are having some trouble</p>
      <button type="button" onClick={getProducts} className="failure-btn">
        Retry
      </button>
    </div>
  )

  const renderSuccess = () => (
    <>
      <CategorySmItem
        onChangeCategoryId={onChangeCategoryId}
        categoryId={categoryId}
        productitems={productsData}
      />

      <div className="items">
        <CategoryItems
          onChangeCategoryId={onChangeCategoryId}
          categoryId={categoryId}
          productitems={productsData}
        />
        <Content productDetails={productsData} />
      </div>

      <Footer />
    </>
  )

  const renderSwitch = () => {
    switch (apiStatus) {
      case apiStatusConst.IN_PROGRESS:
        return renderLoading()
      case apiStatusConst.SUCCESS:
        return renderSuccess()
      case apiStatusConst.FAILURE:
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <div className="home-container1">
      <Header />
      {renderSwitch()}
    </div>
  )
}

export default Home
