import React, {Component} from 'react';
import './ActiveService.css';
import {addRequest, setControlVisibility} from '../../../actions/index';
import {withRouter} from 'react-router-dom';
import {connect} from 'react-redux';
import jQuery from "jquery";
import {getHttpProtocol} from '../../../common/common';
import ActiveServiceList from "./ActiveServiceList/ActiveServiceList";
import moment from 'moment'
import SplitterLayout from 'react-splitter-layout';
import 'react-splitter-layout/lib/index.css';

class ActiveService extends Component {
    constructor(props) {
        super(props);
        this.state = {
            show: false,
            activeThread: { objHash: null, objName: null, list: [] },
            stackTrace: { objHash: null, objName: null, threadId: null, map: {}, show: false }
        };
    }

    close = () => { this.setState({ show: false }); }

    render() {
        const { activeThread } = this.state;
        return (
            <div className={"active-service-overlay " + (this.state.show ? "" : "hidden")}>
                <div className="active-service-modal">
                    <div className="close-btn" onClick={this.close}></div>
                    <SplitterLayout primaryIndex={0} percentage={true} primaryMinSize={30} secondaryMinSize={30} secondaryInitialSize={50}>
                        <div className="active-layout left-pane">
                            <div className="summary-section">
                                <div className="label-title">ACTIVE SERVICE</div>
                                <div className="instance-name">{activeThread.objName}</div>
                                <div className="time-info">{moment().format("YYYY-MM-DD HH:mm:ss")}</div>
                            </div>
                            <div className="chart-content">
                                <ActiveServiceList active={activeThread.list} />
                            </div>
                        </div>
                        <div className="active-layout right-pane">
                            <div className="summary-section">
                                <div className="label-title">STACK TRACE</div>
                            </div>
                            <div className="stack-content">
                                <div className="no-selection">NO SERVICE SELECTED</div>
                            </div>
                        </div>
                    </SplitterLayout>
                </div>
            </div>
        );
    }
}

let mapStateToProps = (state) => ({ config: state.config, serverId: state.serverId });
let mapDispatchToProps = (dispatch) => ({
    addRequest: () => dispatch(addRequest()),
    setControlVisibility: (name, value) => dispatch(setControlVisibility(name, value)),
});

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(ActiveService));
