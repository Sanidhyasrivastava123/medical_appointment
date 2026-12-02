import { useDispatch, useSelector } from 'react-redux'
import { Card, Badge, Button } from '@mediconnect/shared-ui'
import {
  selectCurrentUser,
  selectNotificationsForUser,
  markAsRead,
  markAllAsRead,
  removeNotification,
} from '@mediconnect/shared-store'
import './PatientNotifications.css'

export default function PatientNotifications() {
  const dispatch = useDispatch()
  const user = useSelector(selectCurrentUser)
  const notifications = useSelector(state =>
    selectNotificationsForUser(state, user?.id)
  )

  const unread = notifications.filter(n => !n.read).length
  const sorted = notifications.slice().sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )

  return (
    <div className="patient-notifications">
      <div className="patient-notifications__header">
        <div>
          <h1>Notifications</h1>
          <p>{unread} unread notification{unread !== 1 ? 's' : ''}</p>
        </div>
        {unread > 0 && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => dispatch(markAllAsRead(user.id))}
          >
            Mark All as Read
          </Button>
        )}
      </div>

      {sorted.length === 0 ? (
        <Card>
          <p className="empty-msg">No notifications yet.</p>
        </Card>
      ) : (
        <div className="notif-list">
          {sorted.map(notif => (
            <div
              key={notif.id}
              className={`notif-item ${!notif.read ? 'notif-item--unread' : ''}`}
            >
              <div className="notif-item__dot" />
              <div className="notif-item__body">
                <p className="notif-item__message">{notif.message}</p>
                <div className="notif-item__meta">
                  <Badge text={notif.type} variant={notif.type} />
                  <span className="notif-item__time">
                    {new Date(notif.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="notif-item__actions">
                {!notif.read && (
                  <button
                    className="notif-action"
                    title="Mark as read"
                    onClick={() => dispatch(markAsRead(notif.id))}
                  >
                    ✓
                  </button>
                )}
                <button
                  className="notif-action notif-action--remove"
                  title="Remove"
                  onClick={() => dispatch(removeNotification(notif.id))}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
