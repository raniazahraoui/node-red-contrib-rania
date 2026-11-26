module.exports = function (RED) {
  function RaniaLowerCaseNode(config) {
    RED.nodes.createNode(this, config);
    var node = this;

    node.on('input', function (msg, send, done) {
      // Compatibilité avec les anciennes versions de Node-RED (send/done absents)
      send = send || function () { node.send.apply(node, arguments); };

      if (typeof msg.payload === 'string') {
        msg.payload = "Rania";
        send(msg);
      } else {
        node.warn('msg.payload doit être une chaîne de caractères');
      }

      if (done) { done(); }
    });
  }

  RED.nodes.registerType('rania-lowercase', RaniaLowerCaseNode);
};
