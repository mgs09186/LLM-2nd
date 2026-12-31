function DeviceCard({ name, location }) {
    return (
        <div className="device-card">
            <h3>{name}</h3>
            <p>위치: {location}</p>
        </div>
    );
}

export default DeviceCard;