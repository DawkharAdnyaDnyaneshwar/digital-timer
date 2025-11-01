import './index.css'
import {Component} from 'react'

class DigitalTimer extends Component {
  state = {timerValue: 25, minValue: 25, secValue: 0, isStart: false}

  runBackward = () => {
    const {minValue, secValue} = this.state
    const totalSeconds = minValue * 60 + secValue - 1

    if (totalSeconds > 0) {
      const newMinutes = Math.floor(totalSeconds / 60)
      const newSecond = Math.floor(totalSeconds % 60)

      this.setState({minValue: newMinutes, secValue: newSecond})
    } else {
      clearInterval(this.timer)
      this.setState({isStart: false})
    }
  }

  pauseTimer = () => {
    this.setState({
      isStart: false,
    })
    clearInterval(this.timer)
  }

  startTimer = () => {
    this.setState({
      isStart: true,
    })
    this.timer = setInterval(this.runBackward, 1000)
  }

  resetTimer = () => {
    this.setState({
      timerValue: 25,
      minValue: 25,
      secValue: 0,
      isStart: false,
    })
    clearInterval(this.timer)
  }

  decreaseTimer = () => {
    this.setState(prevState => ({
      timerValue: prevState.timerValue - 1,
      minValue: prevState.timerValue - 1,
      secValue: 0,
    }))
  }

  increaseTimer = () => {
    this.setState(prevState => ({
      timerValue: prevState.timerValue + 1,
      minValue: prevState.timerValue + 1,
      secValue: 0,
    }))
  }

  render() {
    const {timerValue, minValue, secValue, isStart} = this.state

    return (
      <div className="main-container">
        <h1 className="main-heading">Digital Timer</h1>
        <div className="timer-with-control-container">
          <div className="timer-bg-container">
            <div className="timer-container">
              <h1 className="timer">
                {String(minValue).padStart(2, '0')}:
                {String(secValue).padStart(2, '0')}
              </h1>
              <p className="state">{isStart ? 'Running' : 'Paused'}</p>
            </div>
          </div>
          <div className="timer-control-container">
            <div className="btn-container">
              {isStart ? (
                <button
                  type="button"
                  className="custom-btn"
                  onClick={this.pauseTimer}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/pause-icon-img.png"
                    className="icon"
                    alt="pause icon"
                  />
                  Pause
                </button>
              ) : (
                <button
                  className="custom-btn"
                  type="button"
                  onClick={this.startTimer}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/play-icon-img.png "
                    className="icon"
                    alt="play icon"
                  />
                  Start
                </button>
              )}
              <button
                className="custom-btn"
                type="button"
                onClick={this.resetTimer}
              >
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  className="icon"
                  alt="reset icon"
                />
                Reset
              </button>
            </div>
            <p className="set-timer">Set Timer limit</p>
            <div className="increase-decrease-btn-container">
              <button
                className="btn"
                type="button"
                onClick={isStart ? null : this.decreaseTimer}
              >
                -
              </button>
              <p className="timer-shown">{timerValue}</p>
              <button
                className="btn"
                type="button"
                onClick={isStart ? null : this.increaseTimer}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
