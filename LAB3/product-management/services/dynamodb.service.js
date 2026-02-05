const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const {
    DynamoDBDocumentClient,
    ScanCommand,
    PutCommand,
    GetCommand,
    UpdateCommand,
    DeleteCommand
} = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: process.env.AWS_REGION });
const ddb = DynamoDBDocumentClient.from(client);

const TABLE = process.env.DYNAMODB_TABLE;

module.exports = {
    getAll: () =>
        ddb.send(new ScanCommand({ TableName: TABLE })),

    getById: (id) =>
        ddb.send(new GetCommand({
            TableName: TABLE,
            Key: { id }
        })),

    create: (item) =>
        ddb.send(new PutCommand({
            TableName: TABLE,
            Item: item
        })),

    update: (id, data) =>
        ddb.send(new UpdateCommand({
            TableName: TABLE,
            Key: { id },
            UpdateExpression:
                'set #n=:n, price=:p, quantity=:q, url_image=:u',
            ExpressionAttributeNames: {
                '#n': 'name'
            },
            ExpressionAttributeValues: {
                ':n': data.name,
                ':p': data.price,
                ':q': data.quantity,
                ':u': data.url_image
            }
        })),

    remove: (id) =>
        ddb.send(new DeleteCommand({
            TableName: TABLE,
            Key: { id }
        }))
};
