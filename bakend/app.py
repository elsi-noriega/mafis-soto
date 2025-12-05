#importar flask 
# flask cors para conectar con el sevidro 
# pymysql para concentar con la base de datos 
from flask import Flask,jsonify, request
from flask_cors import CORS
import pymysql

app = Flask(__name__)
CORS(app) #permite que react llame sin bloqueos (a la appi)

def get_connection():
    return pymysql.connect(
        host="localhost",
        user="root",
        password="admin",
        database="Activos",
        charset="utf8mb4",
        cursorclass= pymysql.cursors.DictCursor #cursors me permite hacer ssentencias en pymysql 
    ) 
    
""" obtener activos """

# Enetpoint : es una URL de tu appi que ejecuta una funcion y devulve una tespuesta en nuestro caso el primer enetponint /Activos 
# with : reprensenta un content manayer, (crea un contexto/inicia un codigo y lo cierra)
@app.route("/Activos")
def get_activos(): # error
    conn = get_connection()
    with conn.cursor() as cursor:
        cursor.execute("SELECT * FROM activos")
        rows = cursor.fetchall()
    conn.close()
    return jsonify(rows)


"""---------------------------------------"""

""" crear activos con metodos POST """

@app.route('/activos', methods= ['POST']) #decorador de flask. asocia la accion "crear activos" con la url "Activos", es decir que es funcion solo debe ejecutarse cuando se resive una solicitud POST
def crear_activo(): # define la funcion de python que se ejecuta cuando se accede a la ruta 
    data = request.get_json() # data. recupera los datos, es decir el nuevo activo que el cliente envio en el cuerpo de la socilitud 
    conn = get_connection() # establece la conexion con la base de datos 
    with conn.cursor() as cursor: # crear un cursor apartir de la conexion, el cursor es el objeto que se utiliza para ejecutar comandos sql. el bloque with asegura que el cursor se cierre automaticamente despues 
        sql = "INSERT INTO activos (nombreActivo, ubicacion, estado) VALUE (%s, %s, %s)" # define la consulta para insertar datos, %: placeholder(marcador de posoicion)  que se replasaran de forma segura con los valores de las variables 
        cursor.execute(sql,(data['nombreActivo'], data['ubicacion'], data['estado'])) # ejecuta la consulta sql ya creada, los valores se pasan como una dupla y proviene ataques
        conn.commit() #permite guardar los cambios de manera permanente
    conn.close() # cierra las conexiones a la base de datos
    return jsonify({'msg':'creado'}), 201 

@app.route('activos/<int:id>', methods=['PUT'])
def actualizar_activos(id):
    data = request.get_json()
    conn = get_connection()  
    with conn.cursor() as cursor:
        sql = "UPDATE activos SET nombreActivos=%s, ubicacion=%s, estado=%s, WHERE id=%s"
        filas = cursor.execute(sql, (data['nombreActivo'], data['ubicacion'], data['estado'], id))
        conn.commit()
    conn.close()
    if filas == 0:
        return jsonify({'error': 'No encontrado'}), 404
    return jsonify({'mgs': 'Actualizado'})

# ELIMINAR ACTIVOS

@app.route('activos/<int:id>', methods=['DELETE'])
def borrar_activos(id):
    data = request.get_json()
    conn = get_connection()  
    with conn.cursor() as cursor:
        filas = cursor.execute("DELETE FROM activos WHERE id=%s", (id))
        conn.commit()
    conn.close()
    if filas == 0:
        return jsonify({'error': 'No encontrado'}), 404
    return jsonify({'mgs': 'Borrado'})

    
if __name__ == "__main__":
    app.run(debug=True)
    
