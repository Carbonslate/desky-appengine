const { EventEmitter } = require("node:events");

const events = new EventEmitter();

let transport = null;

function send(command) {
  if (!transport) {
    throw new Error("Desky engine is not connected.");
  }

  transport(command);
}

function get(id) {
  return {
    on(event, callback) {
      events.on(`${id}:${event}`, callback);
      return this;
    },

    off(event, callback) {
      events.off(`${id}:${event}`, callback);
      return this;
    },

    setText(value) {
      send({
        action: "setText",
        id,
        value: String(value),
      });

      return this;
    },

    setStyle(value) {
      send({
        action: "setStyle",
        id,
        value,
      });

      return this;
    },

    setVisible(value) {
      send({
        action: "setVisible",
        id,
        value: Boolean(value),
      });

      return this;
    },

    setEnabled(value) {
      send({
        action: "setEnabled",
        id,
        value: Boolean(value),
      });

      return this;
    },

    setValue(value) {
      if (typeof value !== "boolean" && typeof value !== "number") {
        throw new TypeError("Component values must be numbers or booleans.");
      }

      if (typeof value === "number" && !Number.isFinite(value)) {
        throw new TypeError("Invalid numeric value.");
      }

      send({
        action: "setValue",
        id,
        value,
      });

      return this;
    },

    setItems(items) {
      if (!Array.isArray(items)) {
        throw new TypeError("Items must be an array.");
      }

      send({
        action: "setItems",
        id,
        value: items.map(String),
      });

      return this;
    },

    setSelectedIndex(index) {
      if (!Number.isInteger(index) || index < -1) {
        throw new TypeError("Invalid selection index.");
      }

      send({
        action: "setSelectedIndex",
        id,
        value: index,
      });

      return this;
    },

    setSource(source) {
      send({
        action: "setSource",
        id,
        value: String(source),
      });

      return this;
    },

    setRows(rows) {
      if (
        !Array.isArray(rows) ||
        rows.some(
          (row) =>
            row === null || typeof row !== "object" || Array.isArray(row),
        )
      ) {
        throw new TypeError("DataGrid rows must be an array of objects.");
      }

      send({
        action: "setRows",
        id,
        value: rows,
      });

      return this;
    },
  };
}

module.exports = {
  get,

  window: {
    setTitle(value) {
      send({
        action: "setTitle",
        value: String(value),
      });
    },

    close() {
      send({ action: "close" });
    },
  },

  _connect(callback) {
    transport = callback;
  },

  _receive(message) {
    if (message.type === "event") {
      events.emit(`${message.id}:${message.name}`, message.value);
    }
  },
};
