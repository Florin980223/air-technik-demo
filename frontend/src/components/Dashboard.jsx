import StatCard from './StatCard.jsx';
import StatusBadge from './StatusBadge.jsx';
import {
  summaryStats,
  recentInquiries,
  ordersOverview,
  quickActions,
} from '../data/dashboardData.js';

function Dashboard() {
  return (
    <>
      <div className="page-heading">
        <h1>Dashboard</h1>
        <p className="page-heading__subtitle">
          Privire generală asupra ofertelor, comenzilor și producției.
        </p>
      </div>

      <section className="stat-grid" aria-label="Indicatori cheie">
        {summaryStats.map((stat) => (
          <StatCard key={stat.id} label={stat.label} value={stat.value} />
        ))}
      </section>

      <div className="dashboard-grid">
        <section className="panel" aria-labelledby="recent-inquiries-title">
          <h2 id="recent-inquiries-title" className="panel__title">
            Cereri recente
          </h2>
          <p className="panel__description">Ultimele solicitări primite de la clienți.</p>
          <ul className="inquiry-list">
            {recentInquiries.map((inquiry) => (
              <li className="inquiry-item" key={inquiry.id}>
                <div className="inquiry-item__top">
                  <span className="inquiry-item__client">{inquiry.client}</span>
                  <StatusBadge status={inquiry.status} />
                </div>
                <span className="inquiry-item__subject">{inquiry.subject}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel" aria-labelledby="orders-overview-title">
          <h2 id="orders-overview-title" className="panel__title">
            Comenzi
          </h2>
          <p className="panel__description">Stadiul curent al comenzilor active.</p>
          <div className="table-wrapper">
            <table className="orders-table">
              <caption className="sr-only">Lista comenzilor și statusul lor curent</caption>
              <thead>
                <tr>
                  <th scope="col">Comandă</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {ordersOverview.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="panel" aria-labelledby="quick-actions-title">
        <h2 id="quick-actions-title" className="panel__title">
          Acțiuni rapide
        </h2>
        <div className="quick-actions">
          {quickActions.map((action) => (
            <button type="button" className="quick-action-button" key={action.id}>
              {action.label}
            </button>
          ))}
        </div>
      </section>
    </>
  );
}

export default Dashboard;
