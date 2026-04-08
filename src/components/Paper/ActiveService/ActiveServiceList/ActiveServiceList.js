import React, {Component} from 'react';
import './ActiveServiceList.css';

class ActiveServiceList extends Component {
    render() {
        const { active } = this.props;
        // JMeter 부하 테스트 시 응답이 빠르므로 기준을 1초, 3초로 하향 조정
        const groups = {
            normal: active.filter(s => s.elapsed <= 1000).length,
            warning: active.filter(s => s.elapsed > 1000 && s.elapsed <= 3000).length,
            fatal: active.filter(s => s.elapsed > 3000).length
        };
        const max = Math.max(groups.normal, groups.warning, groups.fatal, 1);

        return (
            <div className="active-chart-wrapper">
                <div className="bar-flex-container">
                    <div className="bar-group">
                        <div className="bar normal-bar" style={{height: `${(groups.normal / max) * 100}%`, minHeight: groups.normal > 0 ? '10px' : '0'}}>
                            <span className="count-label">{groups.normal}</span>
                        </div>
                        <span className="axis-label">0-1s</span>
                    </div>
                    <div className="bar-group">
                        <div className="bar warning-bar" style={{height: `${(groups.warning / max) * 100}%`, minHeight: groups.warning > 0 ? '10px' : '0'}}>
                            <span className="count-label">{groups.warning}</span>
                        </div>
                        <span className="axis-label">1-3s</span>
                    </div>
                    <div className="bar-group">
                        <div className="bar fatal-bar" style={{height: `${(groups.fatal / max) * 100}%`, minHeight: groups.fatal > 0 ? '10px' : '0'}}>
                            <span className="count-label">{groups.fatal}</span>
                        </div>
                        <span className="axis-label">3s+</span>
                    </div>
                </div>
                <div className="chart-footer">
                    TOTAL ACTIVE SERVICES: <span className="total-val">{active.length}</span>
                </div>
            </div>
        );
    }
}
export default ActiveServiceList;