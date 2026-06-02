function checkTraffic() {

    const location =
        document.getElementById("locationInput").value;

    const resultBox =
        document.getElementById("resultBox");

    resultBox.innerHTML = `

        <div class="loader"></div>

        <h2 class="loading-text">
            Predicting Live Traffic...
        </h2>

    `;

    fetch("/get_traffic", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            location: location
        })

    })

    .then(response => response.json())

    .then(data => {

        if(data.error){

            resultBox.innerHTML = `
                <h2 class="error">
                    ${data.error}
                </h2>
            `;

            return;
        }

        let color = "#22c55e";

        if(data.status === "Moderate Traffic"){

            color = "#f59e0b";
        }

        if(data.status === "Heavy Traffic"){

            color = "#ef4444";
        }

        resultBox.innerHTML = `

            <div class="status-section">

                <h2 style="color:${color}">
                    🚦 ${data.status}
                </h2>

                <h3>
                    Congestion Score
                </h3>

                <div class="progress">

                    <div
                        class="progress-fill"
                        style="width:${data.congestion}%">
                    </div>

                </div>

                <p class="score">
                    ${data.congestion}%
                </p>

            </div>

            <div class="metrics">

                <div class="card">

                    <h3>🚗</h3>

                    <h2>${data.current_speed}</h2>

                    <p>Current Speed</p>

                </div>

                <div class="card">

                    <h3>⚡</h3>

                    <h2>${data.free_flow_speed}</h2>

                    <p>Free Flow Speed</p>

                </div>

                <div class="card">

                    <h3>📊</h3>

                    <h2>${data.congestion}%</h2>

                    <p>Congestion</p>

                </div>

            </div>

            <div class="info">

                <p>
                    📍 ${data.location}
                </p>

                <p>
                    🛣 ${data.road_name}
                </p>

            </div>

            <div class="prediction">

                🔮 ${data.prediction}

            </div>

        `;
    })

    .catch(error => {

        resultBox.innerHTML = `
            <h2 class="error">
                Network Error
            </h2>
        `;
    });

}