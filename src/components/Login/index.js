import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', isFailure: false, errMsg: ''}

  submitInfo = async event => {
    const {username, password, isFailure} = this.state
    event.preventDefault()
    const options = {
      method: 'POST',

      body: JSON.stringify({username, password}),
    }
    const response = await fetch('https://apis.ccbp.in/login', options)
    console.log(response)
    if (response.ok === true) {
      const data = await response.json()
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})

      const {history} = this.props
      history.replace('/')
      this.setState({errorMsg: '', isFailure: false})
    } else {
      const data = await response.json()
      this.setState({errorMsg: data.error_msg, isFailure: true})
    }
  }

  changeUsername = event => {
    this.setState({username: event.target.value})
  }

  changePassword = event => {
    this.setState({password: event.target.value})
  }

  render() {
    const {username, password, isFailure, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="logo-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
              className="website-logo"
            />
          </div>
          <div className="login-form-container">
            <form onSubmit={this.submitInfo} className="login-form">
              <div className="input-container">
                <label htmlFor="usernameId" className="input-label">
                  USERNAME
                </label>
                <input
                  type="text"
                  id="usernameId"
                  onChange={this.changeUsername}
                  placeholder="Username"
                  value={username}
                  className="login-input"
                />{' '}
              </div>
              <div className="input-container">
                <label htmlFor="passwordId" className="input-label">
                  PASSWORD
                </label>
                <input
                  type="password"
                  id="passwordId"
                  onChange={this.changePassword}
                  value={password}
                  placeholder="Password"
                  className="login-input"
                />
              </div>
              <button type="submit" className="login-button">
                Login
              </button>
            </form>
            {errorMsg !== '' && <p>{errorMsg}</p>}
          </div>
        </div>
      </div>
    )
  }
}

export default Login
