import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import JobItem from '../JobItem'
import './index.css'

const jobStatusConstant = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  loading: 'LOADING',
}
const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    isLoading: false,
    profileApiStatus: true,
    profileDetails: {},
    employeType: [],
    salaryRange: '',
    searchInput: '',
    jobList: [],
    jobStatus: jobStatusConstant.loading,
  }

  componentDidMount() {
    this.getProfile()
    this.getJobs()
  }

  getProfile = async () => {
    this.setState({isLoading: true})
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch('https://apis.ccbp.in/profile', options)

    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      const updatedDetails = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      console.log(updatedDetails)
      this.setState({
        isLoading: false,
        profileDetails: updatedDetails,
        profileApiStatus: true,
      })
    } else {
      this.setState({isLoading: false, profileApiStatus: false})
    }
  }

  getJobs = async () => {
    this.setState({jobStatus: jobStatusConstant.loading})
    const {employeType, salaryRange, searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const emp = employeType.join(',')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(
      `https://apis.ccbp.in/jobs?employment_type=${emp}&minimum_package=${salaryRange}&search=${searchInput}`,
      options,
    )
    if (response.ok === true) {
      const data = await response.json()
      console.log(data.jobs)
      const formattedData = data.jobs.map(item => ({
        id: item.id,
        employmentType: item.employment_type,
        companyLogoUrl: item.company_logo_url,
        jobDescription: item.job_description,
        location: item.location,
        packagePerAnum: item.package_per_annum,
        rating: item.rating,
        title: item.title,
      }))
      this.setState({
        jobList: formattedData,
        jobStatus: jobStatusConstant.success,
      })
    } else {
      this.setState({jobStatus: jobStatusConstant.failure})
    }
  }

  profileUI = () => {
    const {profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails

    return (
      <div className="profile-card">
        <div className="profile-image-container">
          <img src={profileImageUrl} alt="profile" className="profile-image" />
        </div>
        <h1 className="profile-name">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  profileFailure = () => {
    return (
      <button type="button" onClick={this.getProfile} className="retry-button">
        Retry
      </button>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  on = event => {
    const {value, checked} = event.target
    const {employeType} = this.state
    if (checked) {
      this.setState(
        prev => ({
          employeType: [...prev.employeType, value],
        }),
        () => this.getJobs(),
      )
    } else {
      this.setState(
        prev => ({
          employeType: prev.employeType.filter(
            item => item !== event.target.value,
          ),
        }),
        () => this.getJobs(),
      )
    }
    console.log(employeType)
  }

  changeSalary = event =>
    this.setState({salaryRange: event.target.value}, () => this.getJobs())

  changeSearch = event => this.setState({searchInput: event.target.value})

  renderJobSuccess = () => {
    const {jobList} = this.state
    console.log(jobList)
    if (jobList.length === 0) {
      return (
        <div className="no-jobs-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
            alt="no jobs"
            className="no-jobs-image"
          />
          <h1>No Jobs Found</h1>
          <p>We could not find any jobs. Try other filters</p>
        </div>
      )
    } else {
      return (
        <div className="job-list-container">
          <ul className="job-list">
            {jobList.map(item => (
              <JobItem key={item.id} details={item} />
            ))}
          </ul>
        </div>
      )
    }
  }
  renderFailure = () => (
    <div className="no-jobs-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="no-jobs-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.getJobs} className="retry-button">
        Retry
      </button>
    </div>
  )
  render() {
    const {isLoading, profileApiStatus, jobStatus} = this.state

    const renderJobs = () => {
      switch (jobStatus) {
        case jobStatusConstant.success:
          return this.renderJobSuccess()
        case jobStatusConstant.failure:
          return this.renderFailure()
        case jobStatusConstant.loading:
          return this.renderLoader()
        default:
          return null
      }
    }

    return (
      <>
        <Header />
        <div className="jobs-page">
          <div className="jobs-layout">
            <div className="filters-section">
              <div className="profile-section">
                {isLoading
                  ? this.renderLoader()
                  : profileApiStatus
                  ? this.profileUI()
                  : this.profileFailure()}
              </div>

              <hr className="filter-divider" />

              <div className="employment-filter">
                <h1 className="filter-heading">Type of Employment</h1>

                <ul className="employment-list">
                  {employmentTypesList.map(item => (
                    <li key={item.employmentTypeId} className="checkbox-item">
                      <input
                        type="checkbox"
                        value={item.employmentTypeId}
                        id={item.employmentTypeId}
                        onChange={this.on}
                      />
                      <label htmlFor={item.employmentTypeId}>
                        {item.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>

              <hr className="filter-divider" />

              <div className="salary-filter">
                <h1 className="filter-heading">Salary Range</h1>
                <ul className="salary-options">
                  {salaryRangesList.map(item => (
                    <li key={item.salaryRangeId} className="salary-option">
                      <label htmlFor={item.salaryRangeId}>
                        <input
                          type="radio"
                          name="salaryRange"
                          id={item.salaryRangeId}
                          value={item.salaryRangeId}
                          onChange={this.changeSalary}
                        />
                        {item.label}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="jobs-content">
              <div className="search-container">
                <input
                  type="search"
                  onChange={this.changeSearch}
                  placeholder="Search jobs, companies..."
                  id="searchEle"
                  className="search-input"
                />

                <label htmlFor="searchEle" className="search-label">
                  <button
                    type="button"
                    data-testid="searchButton"
                    onClick={this.getJobs}
                    className="search-button"
                  >
                    <BsSearch className="search-icon" />
                  </button>
                </label>
              </div>

              <div className="jobs-results">{renderJobs()}</div>
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
