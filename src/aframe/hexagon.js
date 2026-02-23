AFRAME.registerPrimitive('a-hexagon', {
    defaultComponents: {
        'my-hexagon': {}
    },
    mappings: {
        radius: 'my-hexagon.radius',
        height: 'my-hexagon.height',
        color: 'my-hexagon.color'
    }
});

AFRAME.registerComponent('my-hexagon', {
    schema: {
        radius: { type: 'number', default: 1 },
        height: { type: 'number', default: 0.6 },
        color: { type: 'color', default: '#FFFFFF' }
    },

    init: function () {
        this.createVertices();
        this.createShape();
        this.createGeometry();
        this.createMaterial();
        this.createMesh();
    },

    createVertices: function () {
        this.vertices = [];

        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;

            this.vertices.push(
                new THREE.Vector2(
                    Math.cos(angle) * this.data.radius,
                    Math.sin(angle) * this.data.radius
                )
            );
        }
    },

    createShape: function () {
        this.shape = new THREE.Shape();

        this.shape.moveTo(this.vertices[0].x, this.vertices[0].y);

        for (let i = 1; i < this.vertices.length; i++) {
            this.shape.lineTo(this.vertices[i].x, this.vertices[i].y);
        }

        this.shape.lineTo(this.vertices[0].x, this.vertices[0].y);
    },

    createGeometry: function () {
        this.geometry = new THREE.ExtrudeGeometry(this.shape, {
            depth: this.data.height,
            bevelEnabled: false
        });
    },

    createMaterial: function () {
        this.material = new THREE.MeshLambertMaterial({
            color: new THREE.Color(this.data.color)
        });
    },

    createMesh: function () {
        this.mesh = new THREE.Mesh(this.geometry, this.material);

        this.mesh.rotateOnAxis(
            new THREE.Vector3(1, 0, 0),
            -Math.PI / 2
        );

        this.el.setObject3D('mesh', this.mesh);
    }
});