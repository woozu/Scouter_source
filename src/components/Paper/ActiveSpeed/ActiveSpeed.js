import React, {Component} from 'react';
import './ActiveSpeed.css';
import {connect} from 'react-redux';
import {withRouter} from 'react-router-dom';
import ActiveSpeedBar from './ActiveSpeedBar';

class ActiveSpeed extends Component {
    render() {
        const {data} = this.props;
        var total = { normal: 0, warning: 0, fatal: 0 };

        if (data && data.length > 0) {
            for (var i = 0; i < data.length; i++) {
                var obj = data[i];
                total.normal += Number(obj.v1 || 0);
                total.warning += Number(obj.v2 || 0);
                total.fatal += Number(obj.v3 || 0);
            }
        }

        return (
            <div className="active-speed-container">
                <div className="speed-title">ACTIVE SPEED</div>
                <ActiveSpeedBar counts={total} />
            </div>
        );
    }
}

let mapStateToProps = function(state) {
    return { config: state.config };
};

export default withRouter(connect(mapStateToProps, undefined)(ActiveSpeed));
