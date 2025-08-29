const launches = new Map();

let latestFlightNumber = 100;

const launch = {
    flightNumber: 100,
    mission: 'Kepler Exploration X',
    rocket: 'Explorer IS1',
    launchDate: new Date('December 27, 2026'),
    target: 'Kepler-442 b',
    customers: ['ZTM', 'NASA'],
    upcoming: true,
    success: true,
}

launches.set(launch.flightNumber, launch);

function getAllLaunches() {
    return Array.from(launches.values())
}

function addNewLaunch(launch) {
    latestFlightNumber++;

    launches.set(latestFlightNumber, {
        ...launch,
        flightNumber: latestFlightNumber,
        upcoming: true,
        success: true,
        customers: ['ZTM', 'NASA'],
    });
}

function existsLaunchWithId(id) {
    return launches.has(id);
}

function abortLaunchById(id) {
    const aborted = launches.get(id);
    aborted.upcoming = false;
    aborted.success = false;
    return aborted;
}


module.exports = {
    launches,
    getAllLaunches,
    addNewLaunch,
    abortLaunchById,
    existsLaunchWithId
}