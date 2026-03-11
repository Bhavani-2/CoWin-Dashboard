// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import VaccinationCoverage from '../VaccinationCoverage'
import VaccinationByAge from '../VaccinationByAge'
import VaccinationByGender from '../VaccinationByGender'
import './index.css'

const apiStatusConst = {
  initial: 'INITIAL',
  sucess: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}
class CowinDashboard extends Component {
  state = {
    apiStatus: apiStatusConst.initial,
    sevDaysData: [],
    vaccineAge: [],
    vaccinrGender: [],
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({apiStatus: apiStatusConst.inProgress})
    const url = 'https://apis.ccbp.in/covid-vaccination-data'
    const response = await fetch(url)

    if (response.ok === true) {
      const data = await response.json()

      const formatedData = {
        last7DayVaccination: data.last_7_days_vaccination,
        vaccinationByAge: data.vaccination_by_age,
        vaccinationByGender: data.vaccination_by_gender,
      }

      const sevnDaysFormatedData = formatedData.last7DayVaccination.map(
        each => ({
          dose1: each.dose_1,
          dose2: each.dose_2,
          vaccineDate: each.vaccine_date,
        }),
      )
      this.setState({
        sevDaysData: sevnDaysFormatedData,
        vaccineAge: formatedData.vaccinationByAge,
        vaccinrGender: formatedData.vaccinationByGender,
        apiStatus: apiStatusConst.sucess,
      })
    } else {
      this.setState({apiStatus: apiStatusConst.failure})
    }
  }

  renderLoadingView = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt=" failure view"
        className="failure-img"
      />
      <h1 className="failure-head">Something Went Wrong</h1>
    </div>
  )

  renderData = () => {
    const {sevDaysData, vaccineAge, vaccinrGender} = this.state
    return (
      <>
        <VaccinationCoverage details={sevDaysData} />
        <VaccinationByGender details={vaccinrGender} />
        <VaccinationByAge details={vaccineAge} />
      </>
    )
  }

  renderList = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConst.inProgress:
        return this.renderLoadingView()
      case apiStatusConst.sucess:
        return this.renderData()
      case apiStatusConst.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="cowin-container">
        <div className="cowin-inner-container">
          <div className="logo-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png "
              alt="website logo"
              className="logo"
            />
            <h1 className="heading">Co-WIN</h1>
          </div>
          <h1 className="title">CoWIN Vaccination in India</h1>
          {this.renderList()}
        </div>
      </div>
    )
  }
}

export default CowinDashboard
