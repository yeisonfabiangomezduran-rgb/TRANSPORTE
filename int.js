    // Datos de envíos
        const shipmentsData = [
            {
                id: "ENV-2024-1001",
                cliente: "María González",
                origen: "Bogotá",
                destino: "Medellín",
                estado: "en-transito",
                fecha: "10 Mar 2026",
                conductor: "Juan Pérez",
                peso: "125 kg"
            },
            {
                id: "ENV-2024-1002",
                cliente: "Carlos Ruiz",
                origen: "Cali",
                destino: "Bogotá",
                estado: "entregado",
                fecha: "10 Mar 2026",
                conductor: "Ana Torres",
                peso: "80 kg"
            },
            {
                id: "ENV-2024-1003",
                cliente: "Ana Martínez",
                origen: "Barranquilla",
                destino: "Cali",
                estado: "pendiente",
                fecha: "09 Mar 2026",
                peso: "200 kg"
            },
            {
                id: "ENV-2024-1004",
                cliente: "Jorge López",
                origen: "Medellín",
                destino: "Cartagena",
                estado: "en-transito",
                fecha: "09 Mar 2026",
                conductor: "Pedro Sánchez",
                peso: "150 kg"
            },
            {
                id: "ENV-2024-1005",
                cliente: "Laura Pérez",
                origen: "Bogotá",
                destino: "Barranquilla",
                estado: "entregado",
                fecha: "08 Mar 2026",
                conductor: "María Castro",
                peso: "95 kg"
            },
            {
                id: "ENV-2024-1006",
                cliente: "Roberto Silva",
                origen: "Cartagena",
                destino: "Medellín",
                estado: "pendiente",
                fecha: "08 Mar 2026",
                peso: "110 kg"
            },
            {
                id: "ENV-2024-1007",
                cliente: "Carol Ruiz",
                origen: "Caldas",
                destino: "Bogotá",
                estado: "en-transito",
                fecha: "10 Mar 2026",
                conductor: "Ana Torres",
                peso: "86 kg"
            }
        ];

        // Datos de rastreo
        const trackingData = {
            "ENV-2024-1001": {
                estado: "En tránsito",
                cliente: "María González",
                origen: "Bogotá",
                destino: "Medellín",
                estimado: "11 Mar 2026 - 14:00",
                historial: [
                    { fecha: "10 Mar", hora: "08:00", ubicacion: "Centro de distribución - Bogotá", descripcion: "Paquete recogido", estado: "completed" },
                    { fecha: "10 Mar", hora: "10:30", ubicacion: "En ruta - Autopista Norte", descripcion: "En tránsito hacia Medellín", estado: "current" },
                    { fecha: "11 Mar", hora: "14:00", ubicacion: "Centro de distribución - Medellín", descripcion: "Llegada estimada", estado: "pending" },
                    { fecha: "11 Mar", hora: "16:00", ubicacion: "Dirección final", descripcion: "Entrega programada", estado: "pending" }
                ]
            },
            "ENV-2024-1002": {
                estado: "Entregado",
                cliente: "Carlos Ruiz",
                origen: "Cali",
                destino: "Bogotá",
                estimado: "Entregado - 10 Mar 2026 15:30",
                historial: [
                    { fecha: "09 Mar", hora: "09:00", ubicacion: "Centro de distribución - Cali", descripcion: "Paquete recogido", estado: "completed" },
                    { fecha: "09 Mar", hora: "11:00", ubicacion: "En ruta", descripcion: "En tránsito hacia Bogotá", estado: "completed" },
                    { fecha: "10 Mar", hora: "13:00", ubicacion: "Centro de distribución - Bogotá", descripcion: "Llegada al centro", estado: "completed" },
                    { fecha: "10 Mar", hora: "15:30", ubicacion: "Dirección final - Bogotá", descripcion: "Paquete entregado", estado: "completed" }
                ]
            }
        };

        // Navegación
        function showPage(pageId) {
            // Ocultar todas las páginas
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });

            // Remover clase active de todos los links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });

            // Mostrar página seleccionada
            document.getElementById(pageId).classList.add('active');

            // Activar link correspondiente
            event.target.classList.add('active');

            // Inicializar contenido específico
            if (pageId === 'envios') {
                renderShipments(shipmentsData);
            }
        }

        // Renderizar envíos
        function renderShipments(shipments) {
            const grid = document.getElementById('shipmentsGrid');
            const count = document.getElementById('resultsCount');
            
            count.textContent = `Mostrando ${shipments.length} de ${shipmentsData.length} envíos`;

            if (shipments.length === 0) {
                grid.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📦</div><p>No se encontraron envíos con los filtros aplicados</p></div>';
                return;
            }

            const estadoLabels = {
                'pendiente': '⏱️ Pendiente',
                'en-transito': '🚚 En tránsito',
                'entregado': '✅ Entregado'
            };

            grid.innerHTML = shipments.map(shipment => `
                <div class="card">
                    <div class="card-header">
                        <div class="card-title">
                            <h3>${shipment.id}</h3>
                            <p>Peso: ${shipment.peso}</p>
                        </div>
                        <span class="badge ${shipment.estado}">${estadoLabels[shipment.estado]}</span>
                    </div>
                    <div class="card-info">
                        <div class="info-row">
                            <span class="icon">👤</span>
                            <div>
                                <div class="label">Cliente</div>
                                <div class="text">${shipment.cliente}</div>
                            </div>
                        </div>
                        <div class="info-row">
                            <span class="icon">📍</span>
                            <div>
                                <div class="label">Ruta</div>
                                <div class="text">${shipment.origen} → ${shipment.destino}</div>
                            </div>
                        </div>
                        ${shipment.conductor ? `
                        <div class="info-row">
                            <span class="icon">🚚</span>
                            <div>
                                <div class="label">Conductor</div>
                                <div class="text">${shipment.conductor}</div>
                            </div>
                        </div>
                        ` : ''}
                        <div class="info-row">
                            <span class="icon">📅</span>
                            <div>
                                <div class="label">Fecha</div>
                                <div class="text">${shipment.fecha}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Filtrar envíos
        function filterShipments() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const statusFilter = document.getElementById('statusFilter').value;

            const filtered = shipmentsData.filter(shipment => {
                const matchesSearch = shipment.id.toLowerCase().includes(searchTerm) ||
                                    shipment.cliente.toLowerCase().includes(searchTerm) ||
                                    shipment.destino.toLowerCase().includes(searchTerm);
                
                const matchesStatus = statusFilter === 'todos' || shipment.estado === statusFilter;

                return matchesSearch && matchesStatus;
            });

            renderShipments(filtered);
        }

        // Rastrear envío
        function trackShipment() {
            const trackingNumber = document.getElementById('trackingInput').value;
            const result = document.getElementById('trackingResult');
            const data = trackingData[trackingNumber];

            if (!data) {
                result.innerHTML = `
                    <div class="card">
                        <div class="empty-state">
                            <div class="empty-state-icon">📦</div>
                            <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem;">No se encontró el envío</h3>
                            <p>Por favor verifica el número de seguimiento e intenta nuevamente</p>
                        </div>
                    </div>
                `;
                return;
            }

            const estadoBadgeClass = data.estado === 'Entregado' ? 'entregado' : 'en-transito';

            result.innerHTML = `
                <div class="tracking-summary">
                    <div class="tracking-header">
                        <div>
                            <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 0.25rem;">${trackingNumber}</h3>
                            <p style="color: #6b7280;">Cliente: ${data.cliente}</p>
                        </div>
                        <span class="badge ${estadoBadgeClass}">${data.estado}</span>
                    </div>
                    <div class="tracking-info-grid">
                        <div class="tracking-info-item">
                            <div class="tracking-info-icon" style="background: #dbeafe; color: #2563eb;">📍</div>
                            <div>
                                <div style="font-size: 0.75rem; color: #6b7280; margin-bottom: 0.25rem;">Origen</div>
                                <div style="font-size: 0.875rem; font-weight: 500;">${data.origen}</div>
                            </div>
                        </div>
                        <div class="tracking-info-item">
                            <div class="tracking-info-icon" style="background: #d1fae5; color: #059669;">📍</div>
                            <div>
                                <div style="font-size: 0.75rem; color: #6b7280; margin-bottom: 0.25rem;">Destino</div>
                                <div style="font-size: 0.875rem; font-weight: 500;">${data.destino}</div>
                            </div>
                        </div>
                        <div class="tracking-info-item">
                            <div class="tracking-info-icon" style="background: #e9d5ff; color: #9333ea;">⏱️</div>
                            <div>
                                <div style="font-size: 0.75rem; color: #6b7280; margin-bottom: 0.25rem;">Entrega estimada</div>
                                <div style="font-size: 0.875rem; font-weight: 500;">${data.estimado}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 1.5rem;">Historial de seguimiento</h3>
                    <div class="timeline">
                        ${data.historial.map(item => `
                            <div class="timeline-item">
                                <div class="timeline-icon ${item.estado}">
                                    ${item.estado === 'completed' ? '✓' : item.estado === 'current' ? '🚚' : '⏱️'}
                                </div>
                                <div class="timeline-content">
                                    <div class="timeline-header">
                                        <div class="timeline-title">${item.descripcion}</div>
                                        <div class="timeline-time">${item.fecha} ${item.hora}</div>
                                    </div>
                                    <div class="timeline-location">${item.ubicacion}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Inicializar la página de envíos
        renderShipments(shipmentsData);