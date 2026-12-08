(function(){
var $wnd=self,$doc=undefined,$gwt={},$stats=null,$sessionId=null;
var $moduleName='circuitjsworker',$moduleBase=new URL('.',self.location.href).href;
var $gwt_version='2.8.2',$strongName='9C857AF4F75BC34F9FA88281A2F881D1';
var $intern_0 = {3:1, 13:1, 19:1}, $intern_1 = 4194303, $intern_2 = 1048575, $intern_3 = 524288, $intern_4 = 4194304, $intern_5 = 17592186044416, $intern_6 = 2147483647, $intern_7 = -17592186044416, $intern_8 = {29:1}, $intern_9 = {262:1, 29:1}, $intern_10 = {3:1, 8:1}, $intern_11 = {11:1, 3:1}, $intern_12 = 0.48, $intern_13 = {26:1, 3:1, 8:1}, $intern_14 = {4:1, 7:1}, $intern_15 = 65535, $intern_16 = {3:1}, $intern_17 = 8192, $intern_18 = {10:1, 4:1, 7:1}, $intern_19 = 6.283185307179586, $intern_20 = 10000000000, $intern_21 = {56:1, 4:1, 7:1}, $intern_22 = {14:1, 3:1}, $intern_23 = {4:1, 7:1, 38:1}, $intern_24 = 3.141592653589793, $intern_25 = 0.6366197723675814, $intern_26 = 1.5707963267948966, $intern_27 = {4:1, 7:1, 20:1}, $intern_28 = 0.001, $intern_29 = {4:1, 7:1, 34:1, 20:1}, $intern_30 = {4:1, 7:1, 23:1}, $intern_31 = 100000000, $intern_32 = 0.01, $intern_33 = {10:1, 4:1, 7:1, 33:1}, $intern_34 = 1.0E-6, $intern_35 = -1.0E-6, $intern_36 = {3:1, 8:1, 74:1}, $intern_37 = {4:1, 72:1, 7:1}, $intern_38 = 38.662284941040014, $intern_39 = 0.025865, $intern_40 = {4:1, 35:1, 7:1}, $intern_41 = 1000000000000, $intern_42 = 1.7143528192808883E-7, $intern_43 = 1.0E-8, $intern_44 = 16384, $intern_45 = 0.11764705882352941, $intern_46 = 100000, $intern_47 = 10000, $intern_48 = 1000, $intern_49 = 1000000000, $intern_50 = 1000000, $intern_51 = {4:1, 7:1, 68:1}, $intern_52 = {4:1, 7:1, 103:1}, $intern_53 = 1.0E-4, $intern_54 = {4:1, 7:1, 46:1}, $intern_55 = {4:1, 7:1, 21:1}, $intern_56 = 0.8297872340425532, $intern_57 = 3.7E-4, $intern_58 = 0.0047, $intern_59 = -20.192307692307693, $intern_60 = {4:1, 7:1, 38:1, 118:1}, $intern_61 = {3:1, 13:1, 12:1, 19:1}, $intern_62 = {66:1}, $intern_63 = 15525485;
var _, prototypesByTypeId_0, initFnList_0, permutationId = -1;
function setGwtProperty(propertyName, propertyValue){
  typeof window === 'object' && typeof window['$gwt'] === 'object' && (window['$gwt'][propertyName] = propertyValue);
}

function gwtOnLoad_0(errFn, modName, modBase, softPermutationId){
  ensureModuleInit();
  var initFnList = initFnList_0;
  $moduleName = modName;
  $moduleBase = modBase;
  permutationId = softPermutationId;
  function initializeModules(){
    for (var i = 0; i < initFnList.length; i++) {
      initFnList[i]();
    }
  }

  if (errFn) {
    try {
      $entry(initializeModules)();
    }
     catch (e) {
      errFn(modName, e);
    }
  }
   else {
    $entry(initializeModules)();
  }
}

function ensureModuleInit(){
  initFnList_0 == null && (initFnList_0 = []);
}

function addInitFunctions(){
  ensureModuleInit();
  var initFnList = initFnList_0;
  for (var i = 0; i < arguments.length; i++) {
    initFnList.push(arguments[i]);
  }
}

function typeMarkerFn(){
}

function toString_2(object){
  var number;
  if (Array.isArray(object) && object.typeMarker === typeMarkerFn) {
    return $getName(getClass__Ljava_lang_Class___devirtual$(object)) + '@' + (number = hashCode__I__devirtual$(object) >>> 0 , number.toString(16));
  }
  return object.toString();
}

function portableObjCreate(obj){
  function F(){
  }

  ;
  F.prototype = obj || {};
  return new F;
}

function emptyMethod(){
}

function defineClass(typeId, superTypeIdOrPrototype, castableTypeMap){
  var prototypesByTypeId = prototypesByTypeId_0, superPrototype;
  var prototype_0 = prototypesByTypeId[typeId];
  var clazz = prototype_0 instanceof Array?prototype_0[0]:null;
  if (prototype_0 && !clazz) {
    _ = prototype_0;
  }
   else {
    _ = (superPrototype = superTypeIdOrPrototype && superTypeIdOrPrototype.prototype , !superPrototype && (superPrototype = prototypesByTypeId_0[superTypeIdOrPrototype]) , portableObjCreate(superPrototype));
    _.castableTypeMap = castableTypeMap;
    !superTypeIdOrPrototype && (_.typeMarker = typeMarkerFn);
    prototypesByTypeId[typeId] = _;
  }
  for (var i = 3; i < arguments.length; ++i) {
    arguments[i].prototype = _;
  }
  clazz && (_.___clazz = clazz);
}

function bootstrap(){
  prototypesByTypeId_0 = {};
  !Array.isArray && (Array.isArray = function(vArg){
    return Object.prototype.toString.call(vArg) === '[object Array]';
  }
  );
  function now_0(){
    return (new Date).getTime();
  }

  !Date.now && (Date.now = now_0);
}

bootstrap();
function Object_0(){
}

function equals_Ljava_lang_Object__Z__devirtual$(this$static, other){
  return instanceOfString(this$static)?$equals_0(this$static, other):instanceOfDouble(this$static)?(checkCriticalNotNull(this$static) , this$static === other):instanceOfBoolean(this$static)?(checkCriticalNotNull(this$static) , this$static === other):hasJavaObjectVirtualDispatch(this$static)?this$static.equals_0(other):isJavaArray(this$static)?this$static === other:!!this$static && !!this$static.equals?this$static.equals(other):maskUndefined(this$static) === maskUndefined(other);
}

function getClass__Ljava_lang_Class___devirtual$(this$static){
  return instanceOfString(this$static)?Ljava_lang_String_2_classLit:instanceOfDouble(this$static)?Ljava_lang_Double_2_classLit:instanceOfBoolean(this$static)?Ljava_lang_Boolean_2_classLit:hasJavaObjectVirtualDispatch(this$static)?this$static.___clazz:isJavaArray(this$static)?this$static.___clazz:this$static.___clazz || Array.isArray(this$static) && getClassLiteralForArray(Lcom_google_gwt_core_client_JavaScriptObject_2_classLit, 1) || Lcom_google_gwt_core_client_JavaScriptObject_2_classLit;
}

function hashCode__I__devirtual$(this$static){
  return instanceOfString(this$static)?getHashCode_0(this$static):instanceOfDouble(this$static)?round_int((checkCriticalNotNull(this$static) , this$static)):instanceOfBoolean(this$static)?(checkCriticalNotNull(this$static) , this$static)?1231:1237:hasJavaObjectVirtualDispatch(this$static)?this$static.hashCode_0():isJavaArray(this$static)?getHashCode(this$static):$hashCode(this$static);
}

defineClass(1, null, {}, Object_0);
_.equals_0 = function equals(other){
  return this === other;
}
;
_.getClass_0 = function getClass_0(){
  return this.___clazz;
}
;
_.hashCode_0 = function hashCode_0(){
  return getHashCode(this);
}
;
_.toString_0 = function toString_0(){
  var number;
  return $getName(getClass__Ljava_lang_Class___devirtual$(this)) + '@' + (number = hashCode__I__devirtual$(this) >>> 0 , number.toString(16));
}
;
_.equals = function(other){
  return this.equals_0(other);
}
;
_.hashCode = function(){
  return this.hashCode_0();
}
;
_.toString = function(){
  return this.toString_0();
}
;
function $ensureNamesAreInitialized(this$static){
  if (this$static.typeName != null) {
    return;
  }
  initializeNames(this$static);
}

function $getName(this$static){
  $ensureNamesAreInitialized(this$static);
  return this$static.typeName;
}

function $getSimpleName(this$static){
  $ensureNamesAreInitialized(this$static);
  return this$static.simpleName;
}

function Class(){
  ++nextSequentialId;
  this.typeName = null;
  this.simpleName = null;
  this.packageName = null;
  this.compoundName = null;
  this.canonicalName = null;
  this.typeId = null;
  this.arrayLiterals = null;
}

function createClassObject(packageName, compoundClassName){
  var clazz;
  clazz = new Class;
  clazz.packageName = packageName;
  clazz.compoundName = compoundClassName;
  return clazz;
}

function createForClass(packageName, compoundClassName, typeId){
  var clazz;
  clazz = createClassObject(packageName, compoundClassName);
  maybeSetClassLiteral(typeId, clazz);
  return clazz;
}

function createForPrimitive(className, primitiveTypeId){
  var clazz;
  clazz = createClassObject('', className);
  clazz.typeId = primitiveTypeId;
  clazz.modifiers = 1;
  return clazz;
}

function getClassLiteralForArray_0(leafClass, dimensions){
  var arrayLiterals = leafClass.arrayLiterals = leafClass.arrayLiterals || [];
  return arrayLiterals[dimensions] || (arrayLiterals[dimensions] = leafClass.createClassLiteralForArray(dimensions));
}

function getPrototypeForClass(clazz){
  if (clazz.isPrimitive()) {
    return null;
  }
  var typeId = clazz.typeId;
  return prototypesByTypeId_0[typeId];
}

function initializeNames(clazz){
  if (clazz.isArray_0()) {
    var componentType = clazz.componentType;
    componentType.isPrimitive()?(clazz.typeName = '[' + componentType.typeId):!componentType.isArray_0()?(clazz.typeName = '[L' + componentType.getName() + ';'):(clazz.typeName = '[' + componentType.getName());
    clazz.canonicalName = componentType.getCanonicalName() + '[]';
    clazz.simpleName = componentType.getSimpleName() + '[]';
    return;
  }
  var packageName = clazz.packageName;
  var compoundName = clazz.compoundName;
  compoundName = compoundName.split('/');
  clazz.typeName = join_1('.', [packageName, join_1('$', compoundName)]);
  clazz.canonicalName = join_1('.', [packageName, join_1('.', compoundName)]);
  clazz.simpleName = compoundName[compoundName.length - 1];
}

function join_1(separator, strings){
  var i = 0;
  while (!strings[i] || strings[i] == '') {
    i++;
  }
  var result = strings[i++];
  for (; i < strings.length; i++) {
    if (!strings[i] || strings[i] == '') {
      continue;
    }
    result += separator + strings[i];
  }
  return result;
}

function maybeSetClassLiteral(typeId, clazz){
  var proto;
  if (!typeId) {
    return;
  }
  clazz.typeId = typeId;
  var prototype_0 = getPrototypeForClass(clazz);
  if (!prototype_0) {
    prototypesByTypeId_0[typeId] = [clazz];
    return;
  }
  prototype_0.___clazz = clazz;
}

defineClass(177, 1, {}, Class);
_.createClassLiteralForArray = function createClassLiteralForArray(dimensions){
  var clazz;
  clazz = new Class;
  clazz.modifiers = 4;
  dimensions > 1?(clazz.componentType = getClassLiteralForArray_0(this, dimensions - 1)):(clazz.componentType = this);
  return clazz;
}
;
_.getCanonicalName = function getCanonicalName(){
  $ensureNamesAreInitialized(this);
  return this.canonicalName;
}
;
_.getName = function getName(){
  return $getName(this);
}
;
_.getSimpleName = function getSimpleName(){
  return $getSimpleName(this);
}
;
_.isArray_0 = function isArray(){
  return (this.modifiers & 4) != 0;
}
;
_.isPrimitive = function isPrimitive(){
  return (this.modifiers & 1) != 0;
}
;
_.toString_0 = function toString_14(){
  return ((this.modifiers & 2) != 0?'interface ':(this.modifiers & 1) != 0?'':'class ') + ($ensureNamesAreInitialized(this) , this.typeName);
}
;
_.modifiers = 0;
var nextSequentialId = 1;
var Ljava_lang_Object_2_classLit = createForClass('java.lang', 'Object', 1);
var Ljava_lang_Class_2_classLit = createForClass('java.lang', 'Class', 177);
function $fillInStackTrace(this$static){
  this$static.writetableStackTrace && this$static.backingJsObject !== '__noinit__' && this$static.initializeBackingError();
  return this$static;
}

function $setBackingJsObject(this$static, backingJsObject){
  this$static.backingJsObject = backingJsObject;
  backingJsObject != null && setPropertySafe(backingJsObject, '__java$exception', this$static);
}

function $toString(this$static, message){
  var className;
  className = $getName(this$static.___clazz);
  return message == null?className:className + ': ' + message;
}

function fixIE(e){
  if (!('stack' in e)) {
    try {
      throw e;
    }
     catch (ignored) {
    }
  }
  return e;
}

defineClass(19, 1, {3:1, 19:1});
_.createError = function createError(msg){
  return new Error(msg);
}
;
_.getMessage = function getMessage(){
  return this.detailMessage;
}
;
_.initializeBackingError = function initializeBackingError(){
  var className, errorMessage, message;
  message = this.detailMessage == null?null:this.detailMessage.replace(new RegExp('\n', 'g'), ' ');
  errorMessage = (className = $getName(this.___clazz) , message == null?className:className + ': ' + message);
  $setBackingJsObject(this, fixIE(this.createError(errorMessage)));
  captureStackTrace(this);
}
;
_.toString_0 = function toString_1(){
  return $toString(this, this.getMessage());
}
;
_.backingJsObject = '__noinit__';
_.writetableStackTrace = true;
var Ljava_lang_Throwable_2_classLit = createForClass('java.lang', 'Throwable', 19);
defineClass(13, 19, $intern_0);
var Ljava_lang_Exception_2_classLit = createForClass('java.lang', 'Exception', 13);
function RuntimeException(){
  $fillInStackTrace(this);
  this.initializeBackingError();
}

function RuntimeException_0(message){
  this.detailMessage = message;
  $fillInStackTrace(this);
  this.initializeBackingError();
}

defineClass(28, 13, $intern_0, RuntimeException_0);
var Ljava_lang_RuntimeException_2_classLit = createForClass('java.lang', 'RuntimeException', 28);
defineClass(161, 28, $intern_0);
var Ljava_lang_JsException_2_classLit = createForClass('java.lang', 'JsException', 161);
defineClass(214, 161, $intern_0);
var Lcom_google_gwt_core_client_impl_JavaScriptExceptionBase_2_classLit = createForClass('com.google.gwt.core.client.impl', 'JavaScriptExceptionBase', 214);
function $clinit_JavaScriptException(){
  $clinit_JavaScriptException = emptyMethod;
  NOT_SET = new Object_0;
}

function $ensureInit(this$static){
  var exception;
  if (this$static.message_0 == null) {
    exception = maskUndefined(this$static.e) === maskUndefined(NOT_SET)?null:this$static.e;
    this$static.name_0 = exception == null?'null':instanceOfJso(exception)?getExceptionName0(castToJso(exception)):instanceOfString(exception)?'String':$getName(getClass__Ljava_lang_Class___devirtual$(exception));
    this$static.description = this$static.description + ': ' + (instanceOfJso(exception)?getExceptionDescription0(castToJso(exception)):exception + '');
    this$static.message_0 = '(' + this$static.name_0 + ') ' + this$static.description;
  }
}

function JavaScriptException(e){
  $clinit_JavaScriptException();
  $fillInStackTrace(this);
  this.backingJsObject = e;
  e != null && setPropertySafe(e, '__java$exception', this);
  this.detailMessage = e == null?'null':toString_2(e);
  this.description = '';
  this.e = e;
  this.description = '';
}

function getExceptionDescription0(e){
  return e == null?null:e.message;
}

function getExceptionName0(e){
  return e == null?null:e.name;
}

defineClass(48, 214, {48:1, 3:1, 13:1, 19:1}, JavaScriptException);
_.getMessage = function getMessage_0(){
  $ensureInit(this);
  return this.message_0;
}
;
_.getThrown = function getThrown(){
  return maskUndefined(this.e) === maskUndefined(NOT_SET)?null:this.e;
}
;
var NOT_SET;
var Lcom_google_gwt_core_client_JavaScriptException_2_classLit = createForClass('com.google.gwt.core.client', 'JavaScriptException', 48);
function $hashCode(this$static){
  return !!this$static && !!this$static.hashCode?this$static.hashCode():getHashCode(this$static);
}

var Lcom_google_gwt_core_client_JavaScriptObject_2_classLit = createForClass('com.google.gwt.core.client', 'JavaScriptObject$', 0);
function now_1(){
  if (Date.now) {
    return Date.now();
  }
  return (new Date).getTime();
}

defineClass(263, 1, {});
var Lcom_google_gwt_core_client_Scheduler_2_classLit = createForClass('com.google.gwt.core.client', 'Scheduler', 263);
function $clinit_Impl(){
  $clinit_Impl = emptyMethod;
  !!($clinit_StackTraceCreator() , collector);
}

function apply_0(jsFunction, thisObj, args){
  return jsFunction.apply(thisObj, args);
  var __0;
}

function enter(){
  var now_0;
  if (entryDepth != 0) {
    now_0 = now_1();
    if (now_0 - watchdogEntryDepthLastScheduled > 2000) {
      watchdogEntryDepthLastScheduled = now_0;
      watchdogEntryDepthTimerId = $wnd.setTimeout(watchdogEntryDepthRun, 10);
    }
  }
  if (entryDepth++ == 0) {
    $flushEntryCommands(($clinit_SchedulerImpl() , INSTANCE));
    return true;
  }
  return false;
}

function entry_0(jsFunction){
  $clinit_Impl();
  return function(){
    return entry0(jsFunction, this, arguments);
    var __0;
  }
  ;
}

function entry0(jsFunction, thisObj, args){
  var initialEntry;
  initialEntry = enter();
  try {
    return apply_0(jsFunction, thisObj, args);
  }
   finally {
    exit(initialEntry);
  }
}

function exit(initialEntry){
  initialEntry && $flushFinallyCommands(($clinit_SchedulerImpl() , INSTANCE));
  --entryDepth;
  if (initialEntry) {
    if (watchdogEntryDepthTimerId != -1) {
      watchdogEntryDepthCancel(watchdogEntryDepthTimerId);
      watchdogEntryDepthTimerId = -1;
    }
  }
}

function reportToBrowser(e){
  $clinit_Impl();
  $wnd.setTimeout(function(){
    throw e;
  }
  , 0);
}

function watchdogEntryDepthCancel(timerId){
  $wnd.clearTimeout(timerId);
}

function watchdogEntryDepthRun(){
  entryDepth != 0 && (entryDepth = 0);
  watchdogEntryDepthTimerId = -1;
}

var entryDepth = 0, watchdogEntryDepthLastScheduled = 0, watchdogEntryDepthTimerId = -1;
function $clinit_SchedulerImpl(){
  $clinit_SchedulerImpl = emptyMethod;
  INSTANCE = new SchedulerImpl;
}

function $flushEntryCommands(this$static){
  var oldQueue, rescheduled;
  if (this$static.entryCommands) {
    rescheduled = null;
    do {
      oldQueue = this$static.entryCommands;
      this$static.entryCommands = null;
      rescheduled = runScheduledTasks(oldQueue, rescheduled);
    }
     while (this$static.entryCommands);
    this$static.entryCommands = rescheduled;
  }
}

function $flushFinallyCommands(this$static){
  var oldQueue, rescheduled;
  if (this$static.finallyCommands) {
    rescheduled = null;
    do {
      oldQueue = this$static.finallyCommands;
      this$static.finallyCommands = null;
      rescheduled = runScheduledTasks(oldQueue, rescheduled);
    }
     while (this$static.finallyCommands);
    this$static.finallyCommands = rescheduled;
  }
}

function SchedulerImpl(){
}

function push_0(queue, task){
  !queue && (queue = []);
  queue[queue.length] = task;
  return queue;
}

function runScheduledTasks(tasks, rescheduled){
  var e, i, j, t;
  for (i = 0 , j = tasks.length; i < j; i++) {
    t = tasks[i];
    try {
      t[1]?t[0].$_nullMethod() && (rescheduled = push_0(rescheduled, t)):t[0].execute();
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 19)) {
        e = $e0;
        $clinit_Impl();
        reportToBrowser(instanceOf(e, 48)?castTo(e, 48).getThrown():e);
      }
       else 
        throw toJs($e0);
    }
  }
  return rescheduled;
}

defineClass(223, 263, {}, SchedulerImpl);
var INSTANCE;
var Lcom_google_gwt_core_client_impl_SchedulerImpl_2_classLit = createForClass('com.google.gwt.core.client.impl', 'SchedulerImpl', 223);
function $clinit_StackTraceCreator(){
  $clinit_StackTraceCreator = emptyMethod;
  var c, enforceLegacy;
  enforceLegacy = !supportsErrorStack();
  c = new StackTraceCreator$CollectorModernNoSourceMap;
  collector = enforceLegacy?new StackTraceCreator$CollectorLegacy:c;
}

function captureStackTrace(error){
  $clinit_StackTraceCreator();
  collector.collect(error);
}

function extractFunctionName(fnName){
  var fnRE = /function(?:\s+([\w$]+))?\s*\(/;
  var match_0 = fnRE.exec(fnName);
  return match_0 && match_0[1] || 'anonymous';
}

function supportsErrorStack(){
  if (Error.stackTraceLimit > 0) {
    $wnd.Error.stackTraceLimit = Error.stackTraceLimit = 64;
    return true;
  }
  return 'stack' in new Error;
}

var collector;
defineClass(277, 1, {});
var Lcom_google_gwt_core_client_impl_StackTraceCreator$Collector_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/Collector', 277);
function StackTraceCreator$CollectorLegacy(){
}

defineClass(215, 277, {}, StackTraceCreator$CollectorLegacy);
_.collect = function collect(error){
  var seen = {}, name_1;
  var fnStack = [];
  error['fnStack'] = fnStack;
  var callee = arguments.callee.caller;
  while (callee) {
    var name_0 = ($clinit_StackTraceCreator() , callee.name || (callee.name = extractFunctionName(callee.toString())));
    fnStack.push(name_0);
    var keyName = ':' + name_0;
    var withThisName = seen[keyName];
    if (withThisName) {
      var i, j;
      for (i = 0 , j = withThisName.length; i < j; i++) {
        if (withThisName[i] === callee) {
          return;
        }
      }
    }
    (withThisName || (seen[keyName] = [])).push(callee);
    callee = callee.caller;
  }
}
;
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorLegacy_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorLegacy', 215);
defineClass(278, 277, {});
_.collect = function collect_0(error){
}
;
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorModern_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorModern', 278);
function StackTraceCreator$CollectorModernNoSourceMap(){
}

defineClass(216, 278, {}, StackTraceCreator$CollectorModernNoSourceMap);
var Lcom_google_gwt_core_client_impl_StackTraceCreator$CollectorModernNoSourceMap_2_classLit = createForClass('com.google.gwt.core.client.impl', 'StackTraceCreator/CollectorModernNoSourceMap', 216);
function canSet(array, value_0){
  var elementTypeCategory;
  switch (getElementTypeCategory(array)) {
    case 6:
      return instanceOfString(value_0);
    case 7:
      return instanceOfDouble(value_0);
    case 8:
      return instanceOfBoolean(value_0);
    case 3:
      return Array.isArray(value_0) && (elementTypeCategory = getElementTypeCategory(value_0) , !(elementTypeCategory >= 14 && elementTypeCategory <= 16));
    case 11:
      return value_0 != null && typeof value_0 === 'function';
    case 12:
      return value_0 != null && (typeof value_0 === 'object' || typeof value_0 == 'function');
    case 0:
      return canCast(value_0, array.__elementTypeId$);
    case 2:
      return isJsObjectOrFunction(value_0) && !(value_0.typeMarker === typeMarkerFn);
    case 1:
      return isJsObjectOrFunction(value_0) && !(value_0.typeMarker === typeMarkerFn) || canCast(value_0, array.__elementTypeId$);
    default:return true;
  }
}

function getClassLiteralForArray(clazz, dimensions){
  return getClassLiteralForArray_0(clazz, dimensions);
}

function getElementTypeCategory(array){
  return array.__elementTypeCategory$ == null?10:array.__elementTypeCategory$;
}

function initMultidimensionalArray(leafClassLiteral, castableTypeMapExprs, elementTypeIds, leafElementTypeCategory, dimExprs, count){
  return initMultidimensionalArray_0(leafClassLiteral, castableTypeMapExprs, elementTypeIds, leafElementTypeCategory, dimExprs, 0, count);
}

function initMultidimensionalArray_0(leafClassLiteral, castableTypeMapExprs, elementTypeIds, leafElementTypeCategory, dimExprs, index_0, count){
  var elementTypeCategory, i, isLastDimension, length_0, result;
  length_0 = dimExprs[index_0];
  isLastDimension = index_0 == count - 1;
  elementTypeCategory = isLastDimension?leafElementTypeCategory:0;
  result = initializeArrayElementsWithDefaults(elementTypeCategory, length_0);
  leafElementTypeCategory != 10 && stampJavaTypeInfo(getClassLiteralForArray(leafClassLiteral, count - index_0), castableTypeMapExprs[index_0], elementTypeIds[index_0], elementTypeCategory, result);
  if (!isLastDimension) {
    ++index_0;
    for (i = 0; i < length_0; ++i) {
      result[i] = initMultidimensionalArray_0(leafClassLiteral, castableTypeMapExprs, elementTypeIds, leafElementTypeCategory, dimExprs, index_0, count);
    }
  }
  return result;
}

function initUnidimensionalArray(leafClassLiteral, castableTypeMap, elementTypeId, length_0, elementTypeCategory, dimensions){
  var result;
  result = initializeArrayElementsWithDefaults(elementTypeCategory, length_0);
  elementTypeCategory != 10 && stampJavaTypeInfo(getClassLiteralForArray(leafClassLiteral, dimensions), castableTypeMap, elementTypeId, elementTypeCategory, result);
  return result;
}

function initializeArrayElementsWithDefaults(elementTypeCategory, length_0){
  var array = new Array(length_0);
  var initValue;
  switch (elementTypeCategory) {
    case 14:
    case 15:
      initValue = 0;
      break;
    case 16:
      initValue = false;
      break;
    default:return array;
  }
  for (var i = 0; i < length_0; ++i) {
    array[i] = initValue;
  }
  return array;
}

function isJavaArray(src_0){
  return Array.isArray(src_0) && src_0.typeMarker === typeMarkerFn;
}

function setCheck(array, index_0, value_0){
  checkCriticalArrayType(value_0 == null || canSet(array, value_0));
  return array[index_0] = value_0;
}

function stampJavaTypeInfo(arrayClass, castableTypeMap, elementTypeId, elementTypeCategory, array){
  array.___clazz = arrayClass;
  array.castableTypeMap = castableTypeMap;
  array.typeMarker = typeMarkerFn;
  array.__elementTypeId$ = elementTypeId;
  array.__elementTypeCategory$ = elementTypeCategory;
  return array;
}

function stampJavaTypeInfo_0(array, referenceType){
  getElementTypeCategory(referenceType) != 10 && stampJavaTypeInfo(getClass__Ljava_lang_Class___devirtual$(referenceType), referenceType.castableTypeMap, referenceType.__elementTypeId$, getElementTypeCategory(referenceType), array);
  return array;
}

function create(value_0){
  var a0, a1, a2;
  a0 = value_0 & $intern_1;
  a1 = value_0 >> 22 & $intern_1;
  a2 = value_0 < 0?$intern_2:0;
  return create0(a0, a1, a2);
}

function create_0(a){
  return create0(a.l, a.m, a.h);
}

function create0(l, m, h){
  return {l:l, m:m, h:h};
}

function divMod(a, b, computeRemainder){
  var aIsCopy, aIsMinValue, aIsNegative, bpower, c, negative;
  if (b.l == 0 && b.m == 0 && b.h == 0) {
    throw toJs(new ArithmeticException);
  }
  if (a.l == 0 && a.m == 0 && a.h == 0) {
    computeRemainder && (remainder = create0(0, 0, 0));
    return create0(0, 0, 0);
  }
  if (b.h == $intern_3 && b.m == 0 && b.l == 0) {
    return divModByMinValue(a, computeRemainder);
  }
  negative = false;
  if (b.h >> 19 != 0) {
    b = neg_0(b);
    negative = true;
  }
  bpower = powerOfTwo(b);
  aIsNegative = false;
  aIsMinValue = false;
  aIsCopy = false;
  if (a.h == $intern_3 && a.m == 0 && a.l == 0) {
    aIsMinValue = true;
    aIsNegative = true;
    if (bpower == -1) {
      a = create_0(($clinit_BigLongLib$Const() , MAX_VALUE));
      aIsCopy = true;
      negative = !negative;
    }
     else {
      c = shr(a, bpower);
      negative && negate(c);
      computeRemainder && (remainder = create0(0, 0, 0));
      return c;
    }
  }
   else if (a.h >> 19 != 0) {
    aIsNegative = true;
    a = neg_0(a);
    aIsCopy = true;
    negative = !negative;
  }
  if (bpower != -1) {
    return divModByShift(a, bpower, negative, aIsNegative, computeRemainder);
  }
  if (compare(a, b) < 0) {
    computeRemainder && (aIsNegative?(remainder = neg_0(a)):(remainder = create0(a.l, a.m, a.h)));
    return create0(0, 0, 0);
  }
  return divModHelper(aIsCopy?a:create0(a.l, a.m, a.h), b, negative, aIsNegative, aIsMinValue, computeRemainder);
}

function divModByMinValue(a, computeRemainder){
  if (a.h == $intern_3 && a.m == 0 && a.l == 0) {
    computeRemainder && (remainder = create0(0, 0, 0));
    return create_0(($clinit_BigLongLib$Const() , ONE));
  }
  computeRemainder && (remainder = create0(a.l, a.m, a.h));
  return create0(0, 0, 0);
}

function divModByShift(a, bpower, negative, aIsNegative, computeRemainder){
  var c;
  c = shr(a, bpower);
  negative && negate(c);
  if (computeRemainder) {
    a = maskRight(a, bpower);
    aIsNegative?(remainder = neg_0(a)):(remainder = create0(a.l, a.m, a.h));
  }
  return c;
}

function divModHelper(a, b, negative, aIsNegative, aIsMinValue, computeRemainder){
  var bshift, gte, quotient, shift_0, a1, a2, a0;
  shift_0 = numberOfLeadingZeros(b) - numberOfLeadingZeros(a);
  bshift = shl(b, shift_0);
  quotient = create0(0, 0, 0);
  while (shift_0 >= 0) {
    gte = trialSubtract(a, bshift);
    if (gte) {
      shift_0 < 22?(quotient.l |= 1 << shift_0 , undefined):shift_0 < 44?(quotient.m |= 1 << shift_0 - 22 , undefined):(quotient.h |= 1 << shift_0 - 44 , undefined);
      if (a.l == 0 && a.m == 0 && a.h == 0) {
        break;
      }
    }
    a1 = bshift.m;
    a2 = bshift.h;
    a0 = bshift.l;
    bshift.h = a2 >>> 1;
    bshift.m = a1 >>> 1 | (a2 & 1) << 21;
    bshift.l = a0 >>> 1 | (a1 & 1) << 21;
    --shift_0;
  }
  negative && negate(quotient);
  if (computeRemainder) {
    if (aIsNegative) {
      remainder = neg_0(a);
      aIsMinValue && (remainder = sub_0(remainder, ($clinit_BigLongLib$Const() , ONE)));
    }
     else {
      remainder = create0(a.l, a.m, a.h);
    }
  }
  return quotient;
}

function maskRight(a, bits){
  var b0, b1, b2;
  if (bits <= 22) {
    b0 = a.l & (1 << bits) - 1;
    b1 = b2 = 0;
  }
   else if (bits <= 44) {
    b0 = a.l;
    b1 = a.m & (1 << bits - 22) - 1;
    b2 = 0;
  }
   else {
    b0 = a.l;
    b1 = a.m;
    b2 = a.h & (1 << bits - 44) - 1;
  }
  return create0(b0, b1, b2);
}

function negate(a){
  var neg0, neg1, neg2;
  neg0 = ~a.l + 1 & $intern_1;
  neg1 = ~a.m + (neg0 == 0?1:0) & $intern_1;
  neg2 = ~a.h + (neg0 == 0 && neg1 == 0?1:0) & $intern_2;
  a.l = neg0;
  a.m = neg1;
  a.h = neg2;
}

function numberOfLeadingZeros(a){
  var b1, b2;
  b2 = numberOfLeadingZeros_0(a.h);
  if (b2 == 32) {
    b1 = numberOfLeadingZeros_0(a.m);
    return b1 == 32?numberOfLeadingZeros_0(a.l) + 32:b1 + 20 - 10;
  }
   else {
    return b2 - 12;
  }
}

function powerOfTwo(a){
  var h, l, m;
  l = a.l;
  if ((l & l - 1) != 0) {
    return -1;
  }
  m = a.m;
  if ((m & m - 1) != 0) {
    return -1;
  }
  h = a.h;
  if ((h & h - 1) != 0) {
    return -1;
  }
  if (h == 0 && m == 0 && l == 0) {
    return -1;
  }
  if (h == 0 && m == 0 && l != 0) {
    return numberOfTrailingZeros(l);
  }
  if (h == 0 && m != 0 && l == 0) {
    return numberOfTrailingZeros(m) + 22;
  }
  if (h != 0 && m == 0 && l == 0) {
    return numberOfTrailingZeros(h) + 44;
  }
  return -1;
}

function toDoubleHelper(a){
  return a.l + a.m * $intern_4 + a.h * $intern_5;
}

function trialSubtract(a, b){
  var sum0, sum1, sum2;
  sum2 = a.h - b.h;
  if (sum2 < 0) {
    return false;
  }
  sum0 = a.l - b.l;
  sum1 = a.m - b.m + (sum0 >> 22);
  sum2 += sum1 >> 22;
  if (sum2 < 0) {
    return false;
  }
  a.l = sum0 & $intern_1;
  a.m = sum1 & $intern_1;
  a.h = sum2 & $intern_2;
  return true;
}

var remainder;
function compare(a, b){
  var a0, a1, a2, b0, b1, b2, signA, signB;
  signA = a.h >> 19;
  signB = b.h >> 19;
  if (signA != signB) {
    return signB - signA;
  }
  a2 = a.h;
  b2 = b.h;
  if (a2 != b2) {
    return a2 - b2;
  }
  a1 = a.m;
  b1 = b.m;
  if (a1 != b1) {
    return a1 - b1;
  }
  a0 = a.l;
  b0 = b.l;
  return a0 - b0;
}

function fromDouble(value_0){
  var a0, a1, a2, negative, result;
  if (isNaN(value_0)) {
    return $clinit_BigLongLib$Const() , ZERO;
  }
  if (value_0 < -9223372036854775808) {
    return $clinit_BigLongLib$Const() , MIN_VALUE;
  }
  if (value_0 >= 9223372036854775807) {
    return $clinit_BigLongLib$Const() , MAX_VALUE;
  }
  negative = false;
  if (value_0 < 0) {
    negative = true;
    value_0 = -value_0;
  }
  a2 = 0;
  if (value_0 >= $intern_5) {
    a2 = round_int(value_0 / $intern_5);
    value_0 -= a2 * $intern_5;
  }
  a1 = 0;
  if (value_0 >= $intern_4) {
    a1 = round_int(value_0 / $intern_4);
    value_0 -= a1 * $intern_4;
  }
  a0 = round_int(value_0);
  result = create0(a0, a1, a2);
  negative && negate(result);
  return result;
}

function mul(a, b){
  var a0, a1, a2, a3, a4, b0, b1, b2, b3, b4, c0, c00, c01, c1, c10, c11, c12, c13, c2, c22, c23, c24, p0, p1, p2, p3, p4;
  a0 = a.l & 8191;
  a1 = a.l >> 13 | (a.m & 15) << 9;
  a2 = a.m >> 4 & 8191;
  a3 = a.m >> 17 | (a.h & 255) << 5;
  a4 = (a.h & 1048320) >> 8;
  b0 = b.l & 8191;
  b1 = b.l >> 13 | (b.m & 15) << 9;
  b2 = b.m >> 4 & 8191;
  b3 = b.m >> 17 | (b.h & 255) << 5;
  b4 = (b.h & 1048320) >> 8;
  p0 = a0 * b0;
  p1 = a1 * b0;
  p2 = a2 * b0;
  p3 = a3 * b0;
  p4 = a4 * b0;
  if (b1 != 0) {
    p1 += a0 * b1;
    p2 += a1 * b1;
    p3 += a2 * b1;
    p4 += a3 * b1;
  }
  if (b2 != 0) {
    p2 += a0 * b2;
    p3 += a1 * b2;
    p4 += a2 * b2;
  }
  if (b3 != 0) {
    p3 += a0 * b3;
    p4 += a1 * b3;
  }
  b4 != 0 && (p4 += a0 * b4);
  c00 = p0 & $intern_1;
  c01 = (p1 & 511) << 13;
  c0 = c00 + c01;
  c10 = p0 >> 22;
  c11 = p1 >> 9;
  c12 = (p2 & 262143) << 4;
  c13 = (p3 & 31) << 17;
  c1 = c10 + c11 + c12 + c13;
  c22 = p2 >> 18;
  c23 = p3 >> 5;
  c24 = (p4 & 4095) << 8;
  c2 = c22 + c23 + c24;
  c1 += c0 >> 22;
  c0 &= $intern_1;
  c2 += c1 >> 22;
  c1 &= $intern_1;
  c2 &= $intern_2;
  return create0(c0, c1, c2);
}

function neg_0(a){
  var neg0, neg1, neg2;
  neg0 = ~a.l + 1 & $intern_1;
  neg1 = ~a.m + (neg0 == 0?1:0) & $intern_1;
  neg2 = ~a.h + (neg0 == 0 && neg1 == 0?1:0) & $intern_2;
  return create0(neg0, neg1, neg2);
}

function shl(a, n){
  var res0, res1, res2;
  n &= 63;
  if (n < 22) {
    res0 = a.l << n;
    res1 = a.m << n | a.l >> 22 - n;
    res2 = a.h << n | a.m >> 22 - n;
  }
   else if (n < 44) {
    res0 = 0;
    res1 = a.l << n - 22;
    res2 = a.m << n - 22 | a.l >> 44 - n;
  }
   else {
    res0 = 0;
    res1 = 0;
    res2 = a.l << n - 44;
  }
  return create0(res0 & $intern_1, res1 & $intern_1, res2 & $intern_2);
}

function shr(a, n){
  var a2, negative, res0, res1, res2;
  n &= 63;
  a2 = a.h;
  negative = (a2 & $intern_3) != 0;
  negative && (a2 |= -1048576);
  if (n < 22) {
    res2 = a2 >> n;
    res1 = a.m >> n | a2 << 22 - n;
    res0 = a.l >> n | a.m << 22 - n;
  }
   else if (n < 44) {
    res2 = negative?$intern_2:0;
    res1 = a2 >> n - 22;
    res0 = a.m >> n - 22 | a2 << 44 - n;
  }
   else {
    res2 = negative?$intern_2:0;
    res1 = negative?$intern_1:0;
    res0 = a2 >> n - 44;
  }
  return create0(res0 & $intern_1, res1 & $intern_1, res2 & $intern_2);
}

function sub_0(a, b){
  var sum0, sum1, sum2;
  sum0 = a.l - b.l;
  sum1 = a.m - b.m + (sum0 >> 22);
  sum2 = a.h - b.h + (sum1 >> 22);
  return create0(sum0 & $intern_1, sum1 & $intern_1, sum2 & $intern_2);
}

function toDouble(a){
  if (compare(a, ($clinit_BigLongLib$Const() , ZERO)) < 0) {
    return -toDoubleHelper(neg_0(a));
  }
  return a.l + a.m * $intern_4 + a.h * $intern_5;
}

function $clinit_BigLongLib$Const(){
  $clinit_BigLongLib$Const = emptyMethod;
  MAX_VALUE = create0($intern_1, $intern_1, 524287);
  MIN_VALUE = create0(0, 0, $intern_3);
  ONE = create(1);
  create(2);
  ZERO = create(0);
}

var MAX_VALUE, MIN_VALUE, ONE, ZERO;
function canCast(src_0, dstId){
  if (instanceOfString(src_0)) {
    return !!stringCastMap[dstId];
  }
   else if (src_0.castableTypeMap) {
    return !!src_0.castableTypeMap[dstId];
  }
   else if (instanceOfDouble(src_0)) {
    return !!doubleCastMap[dstId];
  }
   else if (instanceOfBoolean(src_0)) {
    return !!booleanCastMap[dstId];
  }
  return false;
}

function castTo(src_0, dstId){
  checkCriticalType(src_0 == null || canCast(src_0, dstId));
  return src_0;
}

function castToArray(src_0){
  var elementTypeCategory;
  checkCriticalType(src_0 == null || Array.isArray(src_0) && (elementTypeCategory = getElementTypeCategory(src_0) , !(elementTypeCategory >= 14 && elementTypeCategory <= 16)));
  return src_0;
}

function castToJso(src_0){
  checkCriticalType(src_0 == null || isJsObjectOrFunction(src_0) && !(src_0.typeMarker === typeMarkerFn));
  return src_0;
}

function castToString(src_0){
  checkCriticalType(src_0 == null || instanceOfString(src_0));
  return src_0;
}

function charToString(x_0){
  return String.fromCharCode(x_0);
}

function hasJavaObjectVirtualDispatch(src_0){
  return !Array.isArray(src_0) && src_0.typeMarker === typeMarkerFn;
}

function instanceOf(src_0, dstId){
  return src_0 != null && canCast(src_0, dstId);
}

function instanceOfBoolean(src_0){
  return typeof src_0 === 'boolean';
}

function instanceOfDouble(src_0){
  return typeof src_0 === 'number';
}

function instanceOfJso(src_0){
  return src_0 != null && isJsObjectOrFunction(src_0) && !(src_0.typeMarker === typeMarkerFn);
}

function instanceOfString(src_0){
  return typeof src_0 === 'string';
}

function isJsObjectOrFunction(src_0){
  return typeof src_0 === 'object' || typeof src_0 === 'function';
}

function maskUndefined(src_0){
  return src_0 == null?null:src_0;
}

function round_int(x_0){
  return Math.max(Math.min(x_0, $intern_6), -2147483648) | 0;
}

var booleanCastMap, doubleCastMap, stringCastMap;
function toJava(e){
  var javaException;
  if (instanceOf(e, 19)) {
    return e;
  }
  javaException = e && e['__java$exception'];
  if (!javaException) {
    javaException = new JavaScriptException(e);
    captureStackTrace(javaException);
  }
  return javaException;
}

function toJs(t){
  return t.backingJsObject;
}

function compare_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a - b;
    if (!isNaN(result)) {
      return result;
    }
  }
  return compare(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b);
}

function createLongEmul(big_0){
  var a2;
  a2 = big_0.h;
  if (a2 == 0) {
    return big_0.l + big_0.m * $intern_4;
  }
  if (a2 == $intern_2) {
    return big_0.l + big_0.m * $intern_4 - $intern_5;
  }
  return big_0;
}

function div(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a / b;
    if ($intern_7 < result && result < $intern_5) {
      return result < 0?$wnd.Math.ceil(result):$wnd.Math.floor(result);
    }
  }
  return createLongEmul(divMod(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b, false));
}

function fromDouble_0(value_0){
  if ($intern_7 < value_0 && value_0 < $intern_5) {
    return value_0 < 0?$wnd.Math.ceil(value_0):$wnd.Math.floor(value_0);
  }
  return createLongEmul(fromDouble(value_0));
}

function gt(a, b){
  return compare_0(a, b) > 0;
}

function gte_0(a, b){
  return compare_0(a, b) >= 0;
}

function isSmallLong0(value_0){
  return typeof value_0 === 'number';
}

function lt(a, b){
  return compare_0(a, b) < 0;
}

function mul_0(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a * b;
    if ($intern_7 < result && result < $intern_5) {
      return result;
    }
  }
  return createLongEmul(mul(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function neg_1(a){
  var result;
  if (isSmallLong0(a)) {
    result = 0 - a;
    if (!isNaN(result)) {
      return result;
    }
  }
  return createLongEmul(neg_0(a));
}

function sub_1(a, b){
  var result;
  if (isSmallLong0(a) && isSmallLong0(b)) {
    result = a - b;
    if ($intern_7 < result && result < $intern_5) {
      return result;
    }
  }
  return createLongEmul(sub_0(isSmallLong0(a)?toBigLong(a):a, isSmallLong0(b)?toBigLong(b):b));
}

function toBigLong(longValue){
  var a0, a1, a3, value_0;
  value_0 = longValue;
  a3 = 0;
  if (value_0 < 0) {
    value_0 += $intern_5;
    a3 = $intern_2;
  }
  a1 = round_int(value_0 / $intern_4);
  a0 = round_int(value_0 - a1 * $intern_4);
  return create0(a0, a1, a3);
}

function toDouble_0(a){
  var d;
  if (isSmallLong0(a)) {
    d = a;
    return d == -0.?0:d;
  }
  return toDouble(a);
}

function toInt(a){
  if (isSmallLong0(a)) {
    return a | 0;
  }
  return a.l | a.m << 22;
}

function init(){
  $onModuleLoad(new EngineEntryPoint);
}

function DOMException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(261, 28, $intern_0);
var Lcom_google_gwt_xml_client_DOMException_2_classLit = createForClass('com.google.gwt.xml.client', 'DOMException', 261);
function $clinit_XMLParser(){
  $clinit_XMLParser = emptyMethod;
  $clinit_XMLParserImpl();
}

function DOMItem(jso){
  this.jsObject = jso;
}

defineClass(29, 1, $intern_8);
_.equals_0 = function equals_0(o){
  if (instanceOf(o, 29)) {
    return this.jsObject == castTo(o, 29).jsObject;
  }
  return false;
}
;
_.getJsObject = function getJsObject(){
  return this.jsObject;
}
;
_.hashCode_0 = function hashCode_1(){
  return $hashCode(this.jsObject);
}
;
var Lcom_google_gwt_xml_client_impl_DOMItem_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'DOMItem', 29);
function $appendChild(this$static, newChild){
  var appendChildResults, e, newChildJs;
  try {
    newChildJs = castTo(newChild, 29).jsObject;
    appendChildResults = appendChild(this$static.jsObject, newChildJs);
    return build(appendChildResults);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 48)) {
      e = $e0;
      throw toJs(new DOMNodeException(e, this$static));
    }
     else 
      throw toJs($e0);
  }
}

function NodeImpl(jso){
  DOMItem.call(this, jso);
}

function build(node){
  var nodeType;
  if (!node) {
    return null;
  }
  nodeType = getNodeType(node);
  switch (nodeType) {
    case 2:
      return new AttrImpl(node);
    case 4:
      return new CDATASectionImpl(node);
    case 8:
      return new CommentImpl(node);
    case 11:
      return new DocumentFragmentImpl(node);
    case 9:
      return new DocumentImpl(node);
    case 1:
      return new ElementImpl(node);
    case 7:
      return new ProcessingInstructionImpl(node);
    case 3:
      return new TextImpl(node);
    default:return new NodeImpl(node);
  }
}

defineClass(105, 29, $intern_8, NodeImpl);
_.toString_0 = function toString_3(){
  return $clinit_XMLParserImpl() , $toStringImpl(this);
}
;
var Lcom_google_gwt_xml_client_impl_NodeImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'NodeImpl', 105);
function AttrImpl(o){
  NodeImpl.call(this, o);
}

defineClass(254, 105, $intern_8, AttrImpl);
var Lcom_google_gwt_xml_client_impl_AttrImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'AttrImpl', 254);
function CharacterDataImpl(o){
  NodeImpl.call(this, o);
}

defineClass(191, 105, $intern_8);
var Lcom_google_gwt_xml_client_impl_CharacterDataImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'CharacterDataImpl', 191);
function TextImpl(o){
  CharacterDataImpl.call(this, o);
}

defineClass(192, 191, $intern_9, TextImpl);
_.toString_0 = function toString_4(){
  var b, i, x_0;
  b = new StringBuilder;
  x_0 = $split(getData(this.jsObject), '(?=[;&<>\'"])', -1);
  for (i = 0; i < x_0.length; i++) {
    if ($startsWith(x_0[i], ';')) {
      b.string += '&semi;';
      $append_2(b, x_0[i].substr(1));
    }
     else if ($startsWith(x_0[i], '&')) {
      b.string += '&amp;';
      $append_2(b, x_0[i].substr(1));
    }
     else if ($startsWith(x_0[i], '"')) {
      b.string += '&quot;';
      $append_2(b, x_0[i].substr(1));
    }
     else if ($startsWith(x_0[i], "'")) {
      b.string += '&apos;';
      $append_2(b, x_0[i].substr(1));
    }
     else if ($startsWith(x_0[i], '<')) {
      b.string += '&lt;';
      $append_2(b, x_0[i].substr(1));
    }
     else if ($startsWith(x_0[i], '>')) {
      b.string += '&gt;';
      $append_2(b, x_0[i].substr(1));
    }
     else {
      b.string += '' + x_0[i];
    }
  }
  return b.string;
}
;
var Lcom_google_gwt_xml_client_impl_TextImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'TextImpl', 192);
function CDATASectionImpl(o){
  TextImpl.call(this, o);
}

defineClass(255, 192, $intern_9, CDATASectionImpl);
_.toString_0 = function toString_5(){
  var b;
  b = new StringBuilder_0('<![CDATA[');
  $append_2(b, getData(this.jsObject));
  b.string += ']]>';
  return b.string;
}
;
var Lcom_google_gwt_xml_client_impl_CDATASectionImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'CDATASectionImpl', 255);
function CommentImpl(o){
  CharacterDataImpl.call(this, o);
}

defineClass(256, 191, $intern_8, CommentImpl);
_.toString_0 = function toString_6(){
  var b;
  b = new StringBuilder_0('<!--');
  $append_2(b, getData(this.jsObject));
  b.string += '-->';
  return b.string;
}
;
var Lcom_google_gwt_xml_client_impl_CommentImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'CommentImpl', 256);
function DOMNodeException(e, item_0){
  DOMException_0.call(this, 'Error during DOM manipulation of: ' + summarize(item_0.toString_0()));
  checkCriticalState(!this.cause);
  checkCriticalArgument(e != this, 'Self-causation not permitted');
  this.cause = e;
}

defineClass(114, 261, $intern_0, DOMNodeException);
var Lcom_google_gwt_xml_client_impl_DOMNodeException_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'DOMNodeException', 114);
function summarize(text_0){
  return $substring_0(text_0, 0, $wnd.Math.min(text_0.length, 128));
}

function DocumentFragmentImpl(o){
  NodeImpl.call(this, o);
}

defineClass(257, 105, $intern_8, DocumentFragmentImpl);
var Lcom_google_gwt_xml_client_impl_DocumentFragmentImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'DocumentFragmentImpl', 257);
function $createElement(this$static, tagName){
  var e;
  try {
    return castTo(build(createElement(this$static.jsObject, tagName)), 55);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 48)) {
      e = $e0;
      throw toJs(new DOMNodeException(e, this$static));
    }
     else 
      throw toJs($e0);
  }
}

function $createTextNode(this$static, data_0){
  var e;
  try {
    return castTo(build(createTextNode(this$static.jsObject, data_0)), 262);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 48)) {
      e = $e0;
      throw toJs(new DOMNodeException(e, this$static));
    }
     else 
      throw toJs($e0);
  }
}

function $importNode(this$static, importedNode){
  var e;
  try {
    return build(($clinit_XMLParserImpl() , $importNodeImpl(this$static.jsObject, importedNode.jsObject, true)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 48)) {
      e = $e0;
      throw toJs(new DOMNodeException(e, this$static));
    }
     else 
      throw toJs($e0);
  }
}

function DocumentImpl(o){
  NodeImpl.call(this, o);
}

defineClass(258, 105, {283:1, 29:1}, DocumentImpl);
var Lcom_google_gwt_xml_client_impl_DocumentImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'DocumentImpl', 258);
function $removeAttribute(this$static){
  var e;
  try {
    removeAttribute(this$static.jsObject, 'x');
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 48)) {
      e = $e0;
      throw toJs(new DOMNodeException(e, this$static));
    }
     else 
      throw toJs($e0);
  }
}

function $setAttribute(this$static, name_0, value_0){
  var e;
  try {
    setAttribute(this$static.jsObject, name_0, value_0);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 48)) {
      e = $e0;
      throw toJs(new DOMNodeException(e, this$static));
    }
     else 
      throw toJs($e0);
  }
}

function ElementImpl(o){
  NodeImpl.call(this, o);
}

defineClass(259, 105, {55:1, 29:1}, ElementImpl);
var Lcom_google_gwt_xml_client_impl_ElementImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'ElementImpl', 259);
function NodeListImpl(o){
  DOMItem.call(this, o);
}

defineClass(193, 29, $intern_8, NodeListImpl);
_.toString_0 = function toString_7(){
  var b, i;
  b = new StringBuilder;
  for (i = 0; i < getLength(this.jsObject); i++) {
    $append_2(b, build(item_1(this.jsObject, i)).toString_0());
  }
  return b.string;
}
;
var Lcom_google_gwt_xml_client_impl_NodeListImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'NodeListImpl', 193);
function ProcessingInstructionImpl(o){
  NodeImpl.call(this, o);
}

defineClass(260, 105, $intern_8, ProcessingInstructionImpl);
_.toString_0 = function toString_8(){
  return $clinit_XMLParserImpl() , $toStringImpl(this);
}
;
var Lcom_google_gwt_xml_client_impl_ProcessingInstructionImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'ProcessingInstructionImpl', 260);
function $clinit_XMLParserImpl(){
  $clinit_XMLParserImpl = emptyMethod;
  new XMLParserImplSafari;
}

function appendChild(jsObject, newChildJs){
  $clinit_XMLParserImpl();
  return jsObject.appendChild(newChildJs);
}

function createElement(jsObject, tagName){
  $clinit_XMLParserImpl();
  return jsObject.createElement(tagName);
}

function createTextNode(jsObject, data_0){
  $clinit_XMLParserImpl();
  return jsObject.createTextNode(data_0);
}

function getAttribute(o, name_0){
  $clinit_XMLParserImpl();
  return o.getAttribute(name_0);
}

function getChildNodes(t){
  $clinit_XMLParserImpl();
  return t.childNodes;
}

function getData(o){
  $clinit_XMLParserImpl();
  return o.data;
}

function getDocumentElement(o){
  $clinit_XMLParserImpl();
  return o.documentElement;
}

function getLength(o){
  $clinit_XMLParserImpl();
  return o.length;
}

function getNodeType(jsObject){
  $clinit_XMLParserImpl();
  var out = jsObject.nodeType;
  return out == null?-1:out;
}

function getTagName(o){
  $clinit_XMLParserImpl();
  return o.tagName;
}

function item_1(t, index_0){
  $clinit_XMLParserImpl();
  if (index_0 >= t.length) {
    return null;
  }
  return t.item(index_0);
}

function removeAttribute(jsObject, name_0){
  $clinit_XMLParserImpl();
  jsObject.removeAttribute(name_0);
}

function setAttribute(jsObject, name_0, value_0){
  $clinit_XMLParserImpl();
  jsObject.setAttribute(name_0, value_0);
}

defineClass(282, 1, {});
var Lcom_google_gwt_xml_client_impl_XMLParserImpl_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'XMLParserImpl', 282);
function $toStringImpl(node){
  var jsNode = node.getJsObject();
  return (new XMLSerializer).serializeToString(jsNode);
}

defineClass(252, 282, {});
var Lcom_google_gwt_xml_client_impl_XMLParserImplStandard_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'XMLParserImplStandard', 252);
function $clinit_XMLParserImplSafari(){
  var result;
  $clinit_XMLParserImplSafari = emptyMethod;
  $clinit_XMLParserImpl();
  safari2LevelWebKit = (result = / AppleWebKit\/([\d]+)/.exec(navigator.userAgent) , (result?parseInt(result[1]):0) || 0) <= 420;
}

function $importNodeImpl(jsObject, importedNode, deep){
  safari2LevelWebKit && (importedNode = importedNode.cloneNode(deep));
  return jsObject.importNode(importedNode, deep);
}

function XMLParserImplSafari(){
  $clinit_XMLParserImplSafari();
  new DOMParser;
}

defineClass(253, 252, {}, XMLParserImplSafari);
var safari2LevelWebKit = false;
var Lcom_google_gwt_xml_client_impl_XMLParserImplSafari_2_classLit = createForClass('com.google.gwt.xml.client.impl', 'XMLParserImplSafari', 253);
function $adjustBbox(this$static, x1, y1, x2, y2){
  var q;
  if (x1 > x2) {
    q = x1;
    x1 = x2;
    x2 = q;
  }
  if (y1 > y2) {
    q = y1;
    y1 = y2;
    y2 = q;
  }
  x1 = min_1(this$static.boundingBox.x_0, x1);
  y1 = min_1(this$static.boundingBox.y_0, y1);
  x2 = max_1(this$static.boundingBox.x_0 + this$static.boundingBox.width_0, x2);
  y2 = max_1(this$static.boundingBox.y_0 + this$static.boundingBox.height, y2);
  $setBounds(this$static.boundingBox, x1, y1, x2 - x1, y2 - y1);
}

function $adjustLeadsToGrid(this$static, flipX, flipY){
  var adjx, adjy, cx, cy, roundx, roundy;
  cx = (this$static.point1.x_0 + this$static.point2.x_0) / 2 | 0;
  cy = (this$static.point1.y_0 + this$static.point2.y_0) / 2 | 0;
  roundx = flipX?1:-1;
  roundy = flipY?1:-1;
  adjx = $snapGrid_0(app, cx + roundx) - cx;
  adjy = $snapGrid_0(app, cy + roundy) - cy;
  $move(this$static.lead1, adjx, adjy);
  $move(this$static.lead2, adjx, adjy);
}

function $allocNodes(this$static){
  var n;
  n = this$static.getPostCount() + this$static.getInternalNodeCount();
  if (this$static.nodes == null || this$static.nodes.length != n) {
    this$static.nodes = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_CircuitNode_2_classLit, $intern_10, 27, n, 0, 1);
    this$static.volts = initUnidimensionalArray(D_classLit, $intern_11, 5, n, 15, 1);
  }
}

function $calcArrow(a, b, al, aw){
  var adx, ady, l, p1, p2, poly;
  poly = new Polygon;
  p1 = new Point;
  p2 = new Point;
  adx = b.x_0 - a.x_0;
  ady = b.y_0 - a.y_0;
  l = $wnd.Math.sqrt(adx * adx + ady * ady);
  $addPoint(poly, b.x_0, b.y_0);
  $interpPoint2(a, b, p1, p2, 1 - al / l, aw);
  $addPoint(poly, p1.x_0, p1.y_0);
  $addPoint(poly, p2.x_0, p2.y_0);
  return poly;
}

function $calcLeads(this$static, len){
  if (this$static.dn < len || len == 0) {
    this$static.lead1 = this$static.point1;
    this$static.lead2 = this$static.point2;
    return;
  }
  this$static.lead1 = $interpPoint(this$static.point1, this$static.point2, (this$static.dn - len) / (2 * this$static.dn));
  this$static.lead2 = $interpPoint(this$static.point1, this$static.point2, (this$static.dn + len) / (2 * this$static.dn));
}

function $comparePair(x1, x2, y1, y2){
  return x1 == y1 && x2 == y2 || x1 == y2 && x2 == y1;
}

function $createPolygon(a, b, c){
  var p;
  p = new Polygon;
  $addPoint(p, a.x_0, a.y_0);
  $addPoint(p, b.x_0, b.y_0);
  $addPoint(p, c.x_0, c.y_0);
  return p;
}

function $createPolygon_0(a, b, c, d){
  var p;
  p = new Polygon;
  $addPoint(p, a.x_0, a.y_0);
  $addPoint(p, b.x_0, b.y_0);
  $addPoint(p, c.x_0, c.y_0);
  $addPoint(p, d.x_0, d.y_0);
  return p;
}

function $createPolygon_1(a){
  var i, p;
  p = new Polygon;
  for (i = 0; i != a.length; i++)
    $addPoint(p, a[i].x_0, a[i].y_0);
  return p;
}

function $getNode(this$static, n){
  return this$static.nodes[n];
}

function $getNodeAtPoint(this$static, pt){
  var i;
  for (i = 0; i != this$static.getPostCount(); i++) {
    if ($equals(this$static.getPost(i), pt))
      return i;
  }
  return 0;
}

function $getPost(this$static, n){
  return n == 0?this$static.point1:n == 1?this$static.point2:null;
}

function $getSchmittPolygon(this$static, gsize, ctr){
  var h1, h2, hs, len, pts;
  pts = $newPointArray(6);
  hs = 3 * gsize;
  h1 = 3 * gsize;
  h2 = h1 * 2;
  len = distance(this$static.lead1, this$static.lead2);
  pts[0] = $interpPoint_0(this$static.lead1, this$static.lead2, ctr - h2 / len, hs);
  pts[1] = $interpPoint_0(this$static.lead1, this$static.lead2, ctr + h1 / len, hs);
  pts[2] = $interpPoint_0(this$static.lead1, this$static.lead2, ctr + h1 / len, -hs);
  pts[3] = $interpPoint_0(this$static.lead1, this$static.lead2, ctr + h2 / len, -hs);
  pts[4] = $interpPoint_0(this$static.lead1, this$static.lead2, ctr - h1 / len, -hs);
  pts[5] = $interpPoint_0(this$static.lead1, this$static.lead2, ctr - h1 / len, hs);
  return $createPolygon_1(pts);
}

function $interpPoint(a, b, f){
  var p;
  p = new Point;
  p.x_0 = round_int($wnd.Math.floor(a.x_0 * (1 - f) + b.x_0 * f + $intern_12));
  p.y_0 = round_int($wnd.Math.floor(a.y_0 * (1 - f) + b.y_0 * f + $intern_12));
  return p;
}

function $interpPoint_0(a, b, f, g){
  var p;
  p = new Point;
  $interpPoint_2(a, b, p, f, g);
  return p;
}

function $interpPoint_1(a, b, c, f){
  c.x_0 = round_int($wnd.Math.floor(a.x_0 * (1 - f) + b.x_0 * f + $intern_12));
  c.y_0 = round_int($wnd.Math.floor(a.y_0 * (1 - f) + b.y_0 * f + $intern_12));
}

function $interpPoint_2(a, b, c, f, g){
  var gx, gy;
  gx = b.y_0 - a.y_0;
  gy = a.x_0 - b.x_0;
  g /= $wnd.Math.sqrt(gx * gx + gy * gy);
  c.x_0 = round_int($wnd.Math.floor(a.x_0 * (1 - f) + b.x_0 * f + g * gx + $intern_12));
  c.y_0 = round_int($wnd.Math.floor(a.y_0 * (1 - f) + b.y_0 * f + g * gy + $intern_12));
}

function $interpPoint2(a, b, c, d, f, g){
  var gx, gy;
  gx = b.y_0 - a.y_0;
  gy = a.x_0 - b.x_0;
  g /= $wnd.Math.sqrt(gx * gx + gy * gy);
  c.x_0 = round_int($wnd.Math.floor(a.x_0 * (1 - f) + b.x_0 * f + g * gx + $intern_12));
  c.y_0 = round_int($wnd.Math.floor(a.y_0 * (1 - f) + b.y_0 * f + g * gy + $intern_12));
  d.x_0 = round_int($wnd.Math.floor(a.x_0 * (1 - f) + b.x_0 * f - g * gx + $intern_12));
  d.y_0 = round_int($wnd.Math.floor(a.y_0 * (1 - f) + b.y_0 * f - g * gy + $intern_12));
}

function $newPointArray(n){
  var a;
  a = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, n, 0, 1);
  while (n > 0)
    a[--n] = new Point;
  return a;
}

function $reset(this$static){
  var i;
  for (i = 0; i != this$static.getPostCount() + this$static.getInternalNodeCount(); i++)
    this$static.volts[i] = 0;
}

function $setBbox(this$static, x1, y1, x2, y2){
  var q;
  if (x1 > x2) {
    q = x1;
    x1 = x2;
    x2 = q;
  }
  if (y1 > y2) {
    q = y1;
    y1 = y2;
    y2 = q;
  }
  $setBounds(this$static.boundingBox, x1, y1, x2 - x1 + 1, y2 - y1 + 1);
}

function $setBbox_0(this$static, p1, p2, w){
  var dpx, dpy;
  $setBbox(this$static, p1.x_0, p1.y_0, p2.x_0, p2.y_0);
  dpx = round_int(this$static.dpx1 * w);
  dpy = round_int(this$static.dpy1 * w);
  $adjustBbox(this$static, p1.x_0 + dpx, p1.y_0 + dpy, p1.x_0 - dpx, p1.y_0 - dpy);
}

function $setPoints(this$static){
  this$static.dx = this$static.x2 - this$static.x_0;
  this$static.dy = this$static.y2 - this$static.y_0;
  this$static.dn = $wnd.Math.sqrt(this$static.dx * this$static.dx + this$static.dy * this$static.dy);
  this$static.dpx1 = this$static.dy / this$static.dn;
  this$static.dpy1 = -this$static.dx / this$static.dn;
  this$static.dsign = this$static.dy == 0?sign_0(this$static.dx):sign_0(this$static.dy);
  this$static.point1 = new Point_0(this$static.x_0, this$static.y_0);
  this$static.point2 = new Point_0(this$static.x2, this$static.y2);
}

function $setPosition(this$static, x_, y_, x2_, y2_){
  this$static.x_0 = x_;
  this$static.y_0 = y_;
  this$static.x2 = x2_;
  this$static.y2 = y2_;
  this$static.initBoundingBox();
  this$static.setPoints();
}

function $snapGrid(z_0){
  return $snapGrid_0(app, z_0);
}

function $validateRailNode(this$static, n){
  var fpi;
  fpi = new FindPathInfo(2, this$static, this$static.nodes[n], sim);
  if ($findPath(fpi, ground)) {
    $stop(sim, 'Path to ground with no resistance!');
    return false;
  }
  return true;
}

function CircuitElm(xx, yy){
  this.x_0 = this.x2 = xx;
  this.y_0 = this.y2 = yy;
  this.flags = this.getDefaultFlags();
  $allocNodes(this);
  this.initBoundingBox();
}

function CircuitElm_0(xa, ya, xb, yb, f){
  this.x_0 = xa;
  this.y_0 = ya;
  this.x2 = xb;
  this.y2 = yb;
  this.flags = f;
  $allocNodes(this);
  this.initBoundingBox();
}

function abs_0(x_0){
  return x_0 < 0?-x_0:x_0;
}

function distance(p1, p2){
  var x_0, y_0;
  x_0 = p1.x_0 - p2.x_0;
  y_0 = p1.y_0 - p2.y_0;
  return $wnd.Math.sqrt(x_0 * x_0 + y_0 * y_0);
}

function initSimulationClass(app_, sim_){
  sim = sim_;
  app = app_;
  new Point;
  new Point;
}

function max_1(a, b){
  return a > b?a:b;
}

function min_1(a, b){
  return a < b?a:b;
}

function sign_0(x_0){
  return x_0 < 0?-1:x_0 == 0?0:1;
}

defineClass(4, 1, $intern_14);
_.calculateCurrent = function calculateCurrent(){
}
;
_.doStep = function doStep(){
}
;
_.dumpXml = function dumpXml(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
}
;
_.dumpXmlModel = function dumpXmlModel(doc){
}
;
_.getBusWidth = function getBusWidth(){
  return 1;
}
;
_.getChildElmList = function getChildElmList(){
  return null;
}
;
_.getConnectedPost = function getConnectedPost(){
  return this.point2;
}
;
_.getConnectedPost_0 = function getConnectedPost_0(n){
  return this.getConnectedPost();
}
;
_.getConnection = function getConnection(n1, n2){
  return true;
}
;
_.getCurrent = function getCurrent(){
  return this.current_1;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode(n){
  return n == 0 && this.getPostCount() == 2?-this.current_1:this.current_1;
}
;
_.getDefaultFlags = function getDefaultFlags(){
  return 0;
}
;
_.getDumpType = function getDumpType(){
  return 0;
}
;
_.getInternalNodeCount = function getInternalNodeCount(){
  return 0;
}
;
_.getMatrixConnection = function getMatrixConnection(n1, n2){
  return this.getConnection(n1, n2);
}
;
_.getPost = function getPost(n){
  return $getPost(this, n);
}
;
_.getPostCount = function getPostCount(){
  return 2;
}
;
_.getPostWidth = function getPostWidth(n){
  return 1;
}
;
_.getPower = function getPower(){
  return this.getVoltageDiff() * this.current_1;
}
;
_.getScopeValue = function getScopeValue(x_0){
  return x_0 == 3?this.getCurrent():x_0 == 7?this.getPower():this.getVoltageDiff();
}
;
_.getVoltageDiff = function getVoltageDiff(){
  return this.volts[0] - this.volts[1];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount(){
  return 0;
}
;
_.getWireSegments = function getWireSegments(list){
  var b, bw, ep0, ep1, p0, p1;
  bw = this.getBusWidth();
  for (b = 0; b < bw; b++) {
    p0 = this.getPost(b);
    p1 = this.getConnectedPost_0(b);
    ep0 = p0.x_0 + ',' + p0.y_0 + ',' + p0.z_0;
    ep1 = !!p1 && !$equals(p1, p0)?p1.x_0 + ',' + p1.y_0 + ',' + p1.z_0:null;
    $add_2(list, new SimulationManager$WireSegment(this, b, ep0, ep1));
  }
}
;
_.getXmlDumpType = function getXmlDumpType(){
  var t;
  t = this.getDumpType();
  if (t > 64 && t < 127)
    return String.fromCharCode(t & $intern_15);
  return $replace($replace($getName(this.___clazz), 'com.lushprojects.circuitjs1.client.', ''), 'Elm', '');
}
;
_.hasGroundConnection = function hasGroundConnection(n1){
  return false;
}
;
_.initBoundingBox = function initBoundingBox(){
  this.boundingBox = new Rectangle;
  $setBounds(this.boundingBox, min_1(this.x_0, this.x2), min_1(this.y_0, this.y2), abs_0(this.x2 - this.x_0) + 1, abs_0(this.y2 - this.y_0) + 1);
}
;
_.isIdealCapacitor = function isIdealCapacitor(){
  return false;
}
;
_.isRemovableWire = function isRemovableWire(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent(){
  return false;
}
;
_.nonLinear_0 = function nonLinear(){
  return false;
}
;
_.preStamp = function preStamp(){
}
;
_.reset_0 = function reset_1(){
  $reset(this);
}
;
_.setCurrent = function setCurrent(vs, c){
  this.current_1 = c;
}
;
_.setHighVoltage = function setHighVoltage(hv){
}
;
_.setNode = function setNode(p, n){
  this.nodes[p] = n;
}
;
_.setNodeVoltage = function setNodeVoltage(n, c){
  this.volts[n] = c;
  this.calculateCurrent();
}
;
_.setParentList = function setParentList(elmList){
}
;
_.setPoints = function setPoints(){
  $setPoints(this);
}
;
_.setVoltageSource = function setVoltageSource(n, v){
  this.voltSource_0 = v;
}
;
_.setWireCurrent = function setWireCurrent(bit, c){
  this.current_1 = c;
}
;
_.stamp = function stamp(){
}
;
_.startIteration = function startIteration(){
}
;
_.stepFinished = function stepFinished(){
}
;
_.validate = function validate(){
  return true;
}
;
_.current_1 = 0;
_.dn = 0;
_.dpx1 = 0;
_.dpy1 = 0;
_.dsign = 0;
_.dx = 0;
_.dy = 0;
_.flags = 0;
_.inComposite = false;
_.x_0 = 0;
_.x2 = 0;
_.y_0 = 0;
_.y2 = 0;
var app, sim;
var Lcom_lushprojects_circuitjs1_client_CircuitElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CircuitElm', 4);
function $clinit_ChipElm(){
  $clinit_ChipElm = emptyMethod;
  sideFlipXY = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [2, 3, 0, 1]);
}

function $doStep(this$static){
  var i, p;
  for (i = 0; i != this$static.getPostCount(); i++) {
    p = this$static.pins[i];
    p.output && $updateVoltageSource(p.voltSource, p.value_0?this$static.highVoltage:0);
  }
}

function $dumpXml(this$static, elem){
  dumpAttr_1(elem, 'x', this$static.x_0 + ' ' + this$static.y_0 + ' ' + this$static.x2 + ' ' + this$static.y2);
  dumpAttr_0(elem, 'f', this$static.flags);
  this$static.bits > 0 && dumpAttr_0(elem, 'bi', this$static.bits);
  this$static.highVoltage != 5 && dumpAttr(elem, 'hv', this$static.highVoltage);
  this$static.bitOrder != 0 && dumpAttr_0(elem, 'bo', this$static.bitOrder);
}

function $getPost_0(this$static, n){
  return this$static.pins[n].post_0;
}

function $getPostWidth(this$static, n){
  return this$static.pins[n].busWidth;
}

function $makeBitPins(this$static, count, pos, side, offset, name_0, output, state, reversed){
  var i, ii;
  for (i = 0; i != count; i++) {
    ii = reversed?offset + count - 1 - i:offset + i;
    if (this$static.bitOrder == 2) {
      this$static.pins[ii] = new ChipElm$Pin(this$static, pos, side, name_0);
      this$static.pins[ii].busWidth = count;
      this$static.pins[ii].busZ = i;
    }
     else 
      this$static.bitOrder == 1?(this$static.pins[ii] = new ChipElm$Pin(this$static, pos + i, side, name_0 + i)):(this$static.pins[ii] = new ChipElm$Pin(this$static, pos + (count - 1 - i), side, name_0 + i));
    this$static.pins[ii].output = output;
    this$static.pins[ii].state = state;
  }
}

function $reset_0(this$static){
  var i;
  for (i = 0; i != this$static.getPostCount(); i++) {
    this$static.pins[i].value_0 = false;
    this$static.volts[i] = 0;
  }
  this$static.lastClock = false;
}

function $setPoints_0(this$static){
  var i, p, x0, xr, xs, y0, yr, ys;
  x0 = this$static.x_0 + this$static.cspc2;
  y0 = this$static.y_0;
  xr = x0 - this$static.cspc;
  yr = y0 - this$static.cspc;
  this$static.flippedSizeX = this$static.sizeX;
  this$static.flippedSizeY = this$static.sizeY;
  if ((this$static.flags & 4096) != 0) {
    this$static.flippedSizeX = this$static.sizeY;
    this$static.flippedSizeY = this$static.sizeX;
  }
  xs = this$static.flippedSizeX * this$static.cspc2;
  ys = this$static.flippedSizeY * this$static.cspc2;
  for (i = 0; i != this$static.getPostCount(); i++) {
    p = this$static.pins[i];
    p.side = p.side0;
    (this$static.flags & 4096) != 0 && (p.side = sideFlipXY[p.side]);
    switch (p.side) {
      case 0:
        $setPoint(p, x0, y0, 1, 0, 0, -1, 0, 0);
        break;
      case 1:
        $setPoint(p, x0, y0, 1, 0, 0, 1, 0, ys - this$static.cspc2);
        break;
      case 2:
        $setPoint(p, x0, y0, 0, 1, -1, 0, 0, 0);
        break;
      case 3:
        $setPoint(p, x0, y0, 0, 1, 1, 0, xs - this$static.cspc2, 0);
    }
  }
  this$static.rectPointsX = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [xr, xr + xs, xr + xs, xr]);
  this$static.rectPointsY = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [yr, yr, yr + ys, yr + ys]);
  $setBbox(this$static, xr, yr, this$static.rectPointsX[2], this$static.rectPointsY[2]);
}

function $setSize(this$static, s){
  this$static.cspc = 8 * s;
  this$static.cspc2 = this$static.cspc * 2;
  this$static.flags &= -2;
  this$static.flags |= s == 1?1:0;
}

function $setVoltageSource(this$static, j, vs){
  var i, p;
  for (i = 0; i != this$static.getPostCount(); i++) {
    p = this$static.pins[i];
    if (p.output && j-- == 0) {
      p.voltSource = vs;
      $setNodes(vs, ground, this$static.nodes[i]);
      return;
    }
  }
}

function $stamp(this$static){
  var i, p, vsc;
  vsc = 0;
  for (i = 0; i != this$static.getPostCount(); i++) {
    p = this$static.pins[i];
    if (p.output) {
      $stampVoltageSource(ground, this$static.nodes[i], p.voltSource);
      ++vsc;
    }
  }
  vsc != this$static.getVoltageSourceCount() && (console.log('voltage source count does not match number of outputs') , undefined);
}

function $startIteration(this$static){
  var i, p;
  for (i = 0; i != this$static.getPostCount(); i++) {
    p = this$static.pins[i];
    p.output || (p.value_0 = this$static.volts[i] > this$static.highVoltage / 2);
  }
  this$static.execute_0();
}

function $writeOutput(this$static, n, value_0){
  this$static.pins[n].output || (console.log('pin ' + n + ' is not an output!') , undefined);
  this$static.pins[n].value_0 = value_0;
}

function ChipElm(xx, yy){
  CircuitElm.call(this, xx, yy);
  this.needsBits() && (this.bits = this.defaultBitCount());
  this.highVoltage = 5;
  this.setupPins();
  $setSize(this, app.gridSize == 8?1:2);
}

function ChipElm_0(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  var i;
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.needsBits() && ($hasMoreTokens(st)?(this.bits = (new Integer_0($nextToken(st))).value_0):(this.bits = this.defaultBitCount()));
  this.highVoltage = (this.flags & $intern_17) != 0?__parseAndValidateDouble($nextToken(st)):5;
  this.setupPins();
  $setSize(this, (f & 1) != 0?1:2);
  for (i = 0; i != this.getPostCount(); i++) {
    if (this.pins == null)
      this.volts[i] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    else if (this.pins[i].state) {
      this.volts[i] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
      this.pins[i].value_0 = this.volts[i] > this.highVoltage / 2;
    }
  }
}

function readBits(st, output){
  var bitIndex, i, integer;
  integer = 0;
  bitIndex = $intern_6;
  for (i = 0; i < output.length; i++) {
    if (bitIndex >= 32)
      if ($hasMoreTokens(st)) {
        integer = __parseAndValidateInt($nextToken(st), 10);
        bitIndex = 0;
      }
       else 
        break;
    output[i] = (integer & 1 << bitIndex) != 0;
    ++bitIndex;
  }
}

defineClass(10, 4, $intern_18);
_.defaultBitCount = function defaultBitCount(){
  return 4;
}
;
_.doStep = function doStep_0(){
  $doStep(this);
}
;
_.dumpXml = function dumpXml_0(doc, elem){
  $dumpXml(this, elem);
}
;
_.execute_0 = function execute(){
}
;
_.getConnection = function getConnection_0(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_0(n){
  return this.pins[n].current_0;
}
;
_.getPost = function getPost_0(n){
  return $getPost_0(this, n);
}
;
_.getPostWidth = function getPostWidth_0(n){
  return $getPostWidth(this, n);
}
;
_.hasGroundConnection = function hasGroundConnection_0(n1){
  return this.pins[n1].output;
}
;
_.initBoundingBox = function initBoundingBox_0(){
  var fsx, fsy, xr, xs, yr, ys;
  this.boundingBox = new Rectangle;
  $setBounds(this.boundingBox, min_1(this.x_0, this.x2), min_1(this.y_0, this.y2), abs_0(this.x2 - this.x_0) + 1, abs_0(this.y2 - this.y_0) + 1);
  if (this.pins == null || this.cspc == 0)
    return;
  xr = this.x_0 + this.cspc2 - this.cspc;
  yr = this.y_0 - this.cspc;
  fsx = (this.flags & 4096) != 0?this.sizeY:this.sizeX;
  fsy = (this.flags & 4096) != 0?this.sizeX:this.sizeY;
  xs = fsx * this.cspc2;
  ys = fsy * this.cspc2;
  $setBbox(this, xr, yr, xr + xs, yr + ys);
}
;
_.needsBits = function needsBits(){
  return false;
}
;
_.reset_0 = function reset_2(){
  $reset_0(this);
}
;
_.setCurrent = function setCurrent_0(vs, c){
  var i;
  for (i = 0; i != this.getPostCount(); i++)
    this.pins[i].output && this.pins[i].voltSource == vs && (this.pins[i].current_0 = c);
}
;
_.setHighVoltage = function setHighVoltage_0(hv){
  this.highVoltage = hv;
}
;
_.setPoints = function setPoints_0(){
  $setPoints_0(this);
}
;
_.setVoltageSource = function setVoltageSource_0(j, vs){
  $setVoltageSource(this, j, vs);
}
;
_.stamp = function stamp_0(){
  $stamp(this);
}
;
_.startIteration = function startIteration_0(){
  $startIteration(this);
}
;
_.validate = function validate_0(){
  var i;
  for (i = 0; i != this.getPostCount(); i++)
    if (this.pins[i].output && !$validateRailNode(this, i))
      return false;
  return true;
}
;
_.bitOrder = 0;
_.bits = 0;
_.cspc = 0;
_.cspc2 = 0;
_.flippedSizeX = 0;
_.flippedSizeY = 0;
_.highVoltage = 0;
_.lastClock = false;
_.sizeX = 0;
_.sizeY = 0;
var sideFlipXY;
var Lcom_lushprojects_circuitjs1_client_ChipElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ChipElm', 10);
function ADCElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(168, 10, {168:1, 10:1, 4:1, 7:1}, ADCElm);
_.execute_0 = function execute_0(){
  var i, imax, ival, val;
  imax = (1 << this.bits) - 1;
  val = imax * this.volts[this.bits] / this.volts[this.bits + 1];
  ival = round_int(val);
  ival = imax < (0 > ival?0:ival)?imax:0 > ival?0:ival;
  for (i = 0; i != this.bits; i++)
    this.pins[i].value_0 = (ival & 1 << i) != 0;
}
;
_.getDumpType = function getDumpType_0(){
  return 167;
}
;
_.getPostCount = function getPostCount_0(){
  return this.bits + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_0(){
  return this.bits;
}
;
_.needsBits = function needsBits_0(){
  return true;
}
;
_.setupPins = function setupPins(){
  var bitsY;
  this.sizeX = 2;
  bitsY = this.bitOrder == 2?1:this.bits > 2?this.bits:2;
  this.sizeY = bitsY > 2?bitsY:2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this.bits + 2, 0, 1);
  $makeBitPins(this, this.bits, 0, 3, 0, 'D', true, false, false);
  this.pins[this.bits] = new ChipElm$Pin(this, 0, 2, 'In');
  this.pins[this.bits + 1] = new ChipElm$Pin(this, this.sizeY - 1, 2, 'V+');
  $allocNodes(this);
}
;
var Lcom_lushprojects_circuitjs1_client_ADCElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ADCElm', 168);
function AMElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.carrierfreq = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.signalfreq = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.maxVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  (this.flags & 2) != 0 && (this.flags &= -3);
  this.freqTimeZero = 0;
}

defineClass(138, 4, {138:1, 4:1, 7:1}, AMElm);
_.doStep = function doStep_1(){
  var w;
  $updateVoltageSource(this.voltSource_0, (w = $intern_19 * (sim.t - this.freqTimeZero) , ($wnd.Math.sin(w * this.signalfreq) + 1) / 2 * $wnd.Math.sin(w * this.carrierfreq) * this.maxVoltage));
}
;
_.dumpXml = function dumpXml_1(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'cf', this.carrierfreq);
  dumpAttr(elem, 'sf', this.signalfreq);
  dumpAttr(elem, 'mv', this.maxVoltage);
}
;
_.getDumpType = function getDumpType_1(){
  return 200;
}
;
_.getPostCount = function getPostCount_1(){
  return 1;
}
;
_.getPower = function getPower_0(){
  return -this.volts[0] * this.current_1;
}
;
_.getVoltageDiff = function getVoltageDiff_0(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_1(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_1(n1){
  return true;
}
;
_.reset_0 = function reset_3(){
  this.freqTimeZero = 0;
}
;
_.setPoints = function setPoints_1(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 17 / this.dn);
}
;
_.stamp = function stamp_1(){
  $stampVoltageSource(ground, this.nodes[0], this.voltSource_0);
}
;
_.validate = function validate_1(){
  return $validateRailNode(this, 0);
}
;
_.carrierfreq = 0;
_.freqTimeZero = 0;
_.maxVoltage = 0;
_.signalfreq = 0;
var Lcom_lushprojects_circuitjs1_client_AMElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AMElm', 138);
function AmmeterElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 3);
  this.zerocount = 0;
  this.rmsI = 0;
  this.maxI = 0;
  this.minI = 0;
  this.increasingI = true;
  this.decreasingI = true;
  this.scale = 0;
  this.meter = __parseAndValidateInt($nextToken(st), 10);
  try {
    this.scale = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(85, 4, {85:1, 4:1, 7:1}, AmmeterElm);
_.dumpXml = function dumpXml_2(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'me', this.meter);
  dumpAttr_0(elem, 'sc', this.scale);
}
;
_.getDumpType = function getDumpType_2(){
  return 370;
}
;
_.getPower = function getPower_1(){
  return 0;
}
;
_.getVoltageDiff = function getVoltageDiff_1(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_2(){
  return 1;
}
;
_.isWireEquivalent = function isWireEquivalent_0(){
  return true;
}
;
_.setPoints = function setPoints_2(){
  $setPoints(this);
  this.mid = $interpPoint(this.point1, this.point2, 0.6);
  $interpPoint(this.point1, this.point2, 0.5);
  $calcArrow(this.point1, this.mid, 14, 7);
}
;
_.setVoltageSource = function setVoltageSource_1(n, v){
  this.voltSource_0 = v;
  $setNodes(v, this.nodes[0], this.nodes[1]);
}
;
_.stamp = function stamp_2(){
  $stampVoltageSource_0(this.nodes[0], this.nodes[1], this.voltSource_0, 0);
}
;
_.stepFinished = function stepFinished_0(){
  ++this.count;
  this.total += this.current_1 * this.current_1;
  if (this.current_1 > this.maxI && this.increasingI) {
    this.maxI = this.current_1;
    this.increasingI = true;
    this.decreasingI = false;
  }
  if (this.current_1 < this.maxI && this.increasingI) {
    this.minI = this.current_1;
    this.increasingI = false;
    this.decreasingI = true;
    this.total = this.total / this.count;
    this.rmsI = $wnd.Math.sqrt(this.total);
    isNaN(this.rmsI) && (this.rmsI = 0);
    this.count = 0;
    this.total = 0;
  }
  if (this.current_1 < this.minI && this.decreasingI) {
    this.minI = this.current_1;
    this.increasingI = false;
    this.decreasingI = true;
  }
  if (this.current_1 > this.minI && this.decreasingI) {
    this.maxI = this.current_1;
    this.increasingI = true;
    this.decreasingI = false;
    this.total = this.total / this.count;
    this.rmsI = $wnd.Math.sqrt(this.total);
    isNaN(this.rmsI) && (this.rmsI = 0);
    this.count = 0;
    this.total = 0;
  }
  if (this.current_1 == 0) {
    ++this.zerocount;
    if (this.zerocount > 5) {
      this.total = 0;
      this.rmsI = 0;
      this.maxI = 0;
      this.minI = 0;
    }
  }
   else {
    this.zerocount = 0;
  }
}
;
_.count = 0;
_.decreasingI = false;
_.increasingI = false;
_.maxI = 0;
_.meter = 0;
_.minI = 0;
_.rmsI = 0;
_.scale = 0;
_.total = 0;
_.zerocount = 0;
var Lcom_lushprojects_circuitjs1_client_AmmeterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AmmeterElm', 85);
function $setupPins(this$static){
  var i;
  this$static.inputCount = 1 << this$static.selectBitCount;
  this$static.sizeX = this$static.selectBitCount + 1;
  this$static.sizeY = this$static.inputCount + 1;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.inputCount + this$static.selectBitCount + 1, 0, 1);
  for (i = 0; i != this$static.inputCount; i++)
    this$static.pins[i] = new ChipElm$Pin(this$static, i, 2, 'I' + i);
  for (i = 0; i != this$static.selectBitCount; i++)
    this$static.pins[this$static.inputCount + i] = new ChipElm$Pin(this$static, i + 1, 1, 'S' + i);
  this$static.outputPin = this$static.inputCount + this$static.selectBitCount;
  this$static.pins[this$static.outputPin] = new ChipElm$Pin(this$static, 0, 3, 'Z');
  $allocNodes(this$static);
}

function AnalogMuxElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.selectBitCount = 2;
  this.r_on = 20;
  this.r_off = $intern_20;
  this.threshold = 2.5;
  try {
    this.selectBitCount = __parseAndValidateInt($nextToken(st), 10);
    this.r_on = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.r_off = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.threshold = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $setupPins(this);
}

defineClass(142, 10, {142:1, 10:1, 4:1, 7:1}, AnalogMuxElm);
_.calculateCurrent = function calculateCurrent_0(){
  var c, i, i0, i1, outputCurrent, r, selectedInput;
  selectedInput = 0;
  for (i0 = 0; i0 != this.selectBitCount; i0++)
    this.volts[this.inputCount + i0] > this.threshold && (selectedInput |= 1 << i0);
  outputCurrent = 0;
  for (i1 = 0; i1 != this.inputCount; i1++) {
    r = i1 == selectedInput?this.r_on:this.r_off;
    c = (this.volts[i1] - this.volts[this.outputPin]) / r;
    this.pins[i1].current_0 = -c;
    outputCurrent += c;
  }
  this.pins[this.outputPin].current_0 = outputCurrent;
  for (i = 0; i != this.selectBitCount; i++)
    this.pins[this.inputCount + i].current_0 = 0;
}
;
_.doStep = function doStep_2(){
  var i, i0, r, selectedInput;
  selectedInput = 0;
  for (i0 = 0; i0 != this.selectBitCount; i0++)
    this.volts[this.inputCount + i0] > this.threshold && (selectedInput |= 1 << i0);
  for (i = 0; i != this.inputCount; i++) {
    r = i == selectedInput?this.r_on:this.r_off;
    $stampResistor(this.nodes[i], this.nodes[this.outputPin], r);
  }
}
;
_.dumpXml = function dumpXml_3(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'sb', this.selectBitCount);
  dumpAttr(elem, 'ron', this.r_on);
  dumpAttr(elem, 'rof', this.r_off);
  dumpAttr(elem, 'thr', this.threshold);
}
;
_.getConnection = function getConnection_1(n1, n2){
  if (n1 >= this.inputCount && n1 < this.outputPin)
    return false;
  if (n2 >= this.inputCount && n2 < this.outputPin)
    return false;
  return true;
}
;
_.getDumpType = function getDumpType_3(){
  return 432;
}
;
_.getPostCount = function getPostCount_2(){
  return this.inputCount + this.selectBitCount + 1;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_3(){
  return 0;
}
;
_.nonLinear_0 = function nonLinear_0(){
  return true;
}
;
_.setupPins = function setupPins_0(){
  $setupPins(this);
}
;
_.stamp = function stamp_3(){
  var i;
  for (i = 0; i != this.inputCount; i++)
  ;
}
;
_.inputCount = 0;
_.outputPin = 0;
_.r_off = 0;
_.r_on = 0;
_.selectBitCount = 0;
_.threshold = 0;
var Lcom_lushprojects_circuitjs1_client_AnalogMuxElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AnalogMuxElm', 142);
function $setPoints_1(this$static){
  $setPoints(this$static);
  $calcLeads(this$static, 32);
  $adjustLeadsToGrid(this$static, (this$static.flags & 4) != 0, (this$static.flags & 8) != 0);
  new Point;
  this$static.openhs = (this$static.flags & 4) != 0 != ((this$static.flags & 8) != 0) != ((this$static.flags & 16) != 0)?-16:16;
  this$static.point3 = $interpPoint_0(this$static.lead1, this$static.lead2, 0.5, -this$static.openhs);
  $interpPoint_0(this$static.lead1, this$static.lead2, 0.5, -this$static.openhs / 2 | 0);
}

function AnalogSwitchElm(){
  CircuitElm.call(this, 0, 0);
  this.r_on = 20;
  this.r_off = $intern_20;
  this.threshold = 2.5;
  this.flags |= 2;
}

function AnalogSwitchElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.r_on = 20;
  this.r_off = $intern_20;
  this.threshold = 2.5;
  try {
    this.r_on = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.r_off = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.threshold = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(56, 4, $intern_21, AnalogSwitchElm, AnalogSwitchElm_0);
_.calculateCurrent = function calculateCurrent_1(){
  if (this.resistance == 0)
    return;
  (this.flags & 2) != 0 && this.open_0?(this.current_1 = 0):(this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance);
}
;
_.doStep = function doStep_3(){
  this.open_0 = this.volts[2] < this.threshold;
  (this.flags & 1) != 0 && (this.open_0 = !this.open_0);
  if (!((this.flags & 2) != 0 && this.open_0)) {
    this.resistance = this.open_0?this.r_off:this.r_on;
    $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
  }
}
;
_.dumpXml = function dumpXml_4(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ron', this.r_on);
  dumpAttr(elem, 'roff', this.r_off);
  dumpAttr(elem, 'th', this.threshold);
}
;
_.getConnection = function getConnection_2(n1, n2){
  if (n1 == 2 || n2 == 2)
    return false;
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_1(n){
  if (n == 2)
    return 0;
  if (n == 0)
    return -this.current_1;
  return this.current_1;
}
;
_.getDumpType = function getDumpType_4(){
  return 159;
}
;
_.getPost = function getPost_1(n){
  return n == 0?this.point1:n == 1?this.point2:this.point3;
}
;
_.getPostCount = function getPostCount_3(){
  return 3;
}
;
_.getXmlDumpType = function getXmlDumpType_0(){
  return 'as';
}
;
_.hasGroundConnection = function hasGroundConnection_2(n1){
  return (this.flags & 2) != 0 && n1 < 2;
}
;
_.nonLinear_0 = function nonLinear_1(){
  return true;
}
;
_.setPoints = function setPoints_3(){
  $setPoints_1(this);
}
;
_.stamp = function stamp_4(){
  if ((this.flags & 2) != 0) {
    $stampResistor(this.nodes[0], ground, this.r_off);
    $stampResistor(this.nodes[1], ground, this.r_off);
  }
}
;
_.open_0 = false;
_.openhs = 0;
_.r_off = 0;
_.r_on = 0;
_.resistance = 0;
_.threshold = 0;
var Lcom_lushprojects_circuitjs1_client_AnalogSwitchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AnalogSwitchElm', 56);
function AnalogSwitch2Elm(xa, ya, xb, yb, f, st){
  AnalogSwitchElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(199, 56, $intern_21, AnalogSwitch2Elm);
_.calculateCurrent = function calculateCurrent_2(){
  this.open_0?(this.current_1 = (this.volts[0] - this.volts[2]) / this.r_on):(this.current_1 = (this.volts[0] - this.volts[1]) / this.r_on);
}
;
_.doStep = function doStep_4(){
  this.open_0 = this.volts[3] < this.threshold;
  (this.flags & 1) != 0 && (this.open_0 = !this.open_0);
  if (this.open_0) {
    $stampResistor(this.nodes[0], this.nodes[2], this.r_on);
    (this.flags & 2) != 0 || $stampResistor(this.nodes[0], this.nodes[1], this.r_off);
  }
   else {
    $stampResistor(this.nodes[0], this.nodes[1], this.r_on);
    (this.flags & 2) != 0 || $stampResistor(this.nodes[0], this.nodes[2], this.r_off);
  }
}
;
_.getConnection = function getConnection_3(n1, n2){
  if (n1 == 3 || n2 == 3)
    return false;
  if ((this.flags & 2) != 0)
    return $comparePair(n1, n2, 0, this.open_0?2:1);
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_2(n){
  var position;
  if (n == 0)
    return -this.current_1;
  position = this.open_0?1:0;
  if (n == position + 1)
    return this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_5(){
  return 160;
}
;
_.getMatrixConnection = function getMatrixConnection_0(n1, n2){
  return n1 != 3 && n2 != 3;
}
;
_.getPost = function getPost_2(n){
  return n == 0?this.point1:n == 3?this.ctlPoint:this.swposts[n - 1];
}
;
_.getPostCount = function getPostCount_4(){
  return 4;
}
;
_.getXmlDumpType = function getXmlDumpType_1(){
  return 'as2';
}
;
_.hasGroundConnection = function hasGroundConnection_3(n){
  return (this.flags & 2) != 0 && n != 3;
}
;
_.setPoints = function setPoints_4(){
  $setPoints_1(this);
  $calcLeads(this, 32);
  $adjustLeadsToGrid(this, (this.flags & 4) != 0, (this.flags & 8) != 0);
  this.swposts = $newPointArray(2);
  this.swpoles = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, this.swpoles[0], this.swpoles[1], 1, this.openhs);
  $interpPoint2(this.point1, this.point2, this.swposts[0], this.swposts[1], 1, this.openhs);
  this.ctlPoint = $interpPoint_0(this.lead1, this.lead2, 0.5, this.openhs);
}
;
_.stamp = function stamp_5(){
  if ((this.flags & 2) != 0) {
    $stampResistor(this.nodes[1], ground, this.r_off);
    $stampResistor(this.nodes[2], ground, this.r_off);
  }
}
;
var Lcom_lushprojects_circuitjs1_client_AnalogSwitch2Elm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AnalogSwitch2Elm', 199);
function $getInput(this$static, x_0){
  var high, res;
  high = (this$static.flags & 4) == 0;
  if ((this$static.flags & 2) == 0)
    return this$static.volts[x_0] > this$static.highVoltage * 0.5?high:!high;
  res = this$static.volts[x_0] > this$static.highVoltage * (this$static.inputStates[x_0]?0.35:0.55);
  this$static.inputStates[x_0] = res;
  return res?high:!high;
}

function $setPoints_2(this$static){
  var adj, hs, i, i0;
  $setPoints(this$static);
  this$static.inputStates = initUnidimensionalArray(Z_classLit, $intern_22, 5, this$static.inputCount, 16, 1);
  hs = this$static.gheight;
  this$static.ww = this$static.gwidth2;
  this$static.ww > this$static.dn / 2 && (this$static.ww = round_int(this$static.dn / 2));
  this$static.isInverting() && this$static.ww + 8 > this$static.dn / 2 && (this$static.ww = round_int(this$static.dn / 2 - 8));
  $calcLeads(this$static, this$static.ww * 2);
  this$static.inPosts = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this$static.inputCount, 0, 1);
  this$static.inGates = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this$static.inputCount, 0, 1);
  i0 = -this$static.inputCount / 2 | 0;
  (this$static.flags & 4) != 0?(this$static.icircles = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this$static.inputCount, 0, 1)):(this$static.icircles = null);
  for (i = 0; i != this$static.inputCount; ++i , i0++) {
    i0 == 0 && (this$static.inputCount & 1) == 0 && ++i0;
    adj = this$static.getLeadAdjustment(i);
    this$static.inPosts[i] = $interpPoint_0(this$static.point1, this$static.point2, 0, hs * i0);
    this$static.inGates[i] = $interpPoint_0(this$static.lead1, this$static.lead2, this$static.icircles != null?-8 / (this$static.ww * 2) + adj:adj, hs * i0);
    this$static.icircles != null && (this$static.icircles[i] = $interpPoint_0(this$static.lead1, this$static.lead2, -4 / (this$static.ww * 2), hs * i0));
  }
  this$static.hs2 = this$static.gwidth * ((this$static.inputCount / 2 | 0) + 1);
  $setBbox_0(this$static, this$static.point1, this$static.point2, this$static.hs2);
  (this$static.flags & 2) != 0 && $getSchmittPolygon(this$static, this$static.gsize, 0.4699999988079071);
}

function $setupVolts(this$static){
  var i;
  for (i = 0; i != this$static.inputCount; i++)
    this$static.volts[i] = this$static.lastOutput ^ this$static.isInverting()?this$static.highVoltage:0;
}

function GateElm(xa, ya, xb, yb, f, st){
  var lastOutputVoltage;
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.inputCount = 2;
  this.inputCount = (new Integer_0($nextToken(st))).value_0;
  lastOutputVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.highVoltage = 5;
  try {
    this.highVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.lastOutput = lastOutputVoltage > this.highVoltage * 0.5;
  this.gsize = (f & 1) != 0?1:2;
  this.gwidth = 7 * ((f & 1) != 0?1:2);
  this.gwidth2 = 14 * ((f & 1) != 0?1:2);
  this.gheight = 8 * ((f & 1) != 0?1:2);
  this.flags &= -2;
  this.flags |= ((f & 1) != 0?1:2) == 1?1:0;
  $allocNodes(this);
  $setupVolts(this);
}

defineClass(38, 4, $intern_23);
_.doStep = function doStep_5(){
  var f, res;
  f = this.calcFunction();
  this.isInverting() && (f = !f);
  if (this.propagationDelay == 0 && this.lastTime != sim.t) {
    if (this.lastOutput == !f) {
      if (this.oscillationCount++ > 50) {
        this.oscillationCount = 0;
        $getrand(app, 10) > 5 && (f = this.lastOutput);
      }
    }
     else 
      this.oscillationCount = 0;
    this.lastTime = sim.t;
  }
  if (this.propagationDelay > 0) {
    if (f != this.lastOutput) {
      if (this.delayEndTime == 0)
        this.delayEndTime = sim.t + this.propagationDelay;
      else if (sim.t >= this.delayEndTime) {
        this.lastOutput = f;
        this.delayEndTime = 0;
      }
    }
     else {
      this.delayEndTime = 0;
    }
  }
   else {
    this.lastOutput = f;
  }
  res = this.lastOutput?this.highVoltage:0;
  $updateVoltageSource(this.voltSource_0, res);
}
;
_.dumpXml = function dumpXml_5(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  this.highVoltage != 5 && dumpAttr(elem, 'hi', this.highVoltage);
  this.inputCount != 2 && dumpAttr_0(elem, 'in', this.inputCount);
  this.propagationDelay != 0 && dumpAttr(elem, 'pd', this.propagationDelay);
}
;
_.getConnection = function getConnection_4(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_3(n){
  if (n == this.inputCount)
    return this.current_1;
  return 0;
}
;
_.getLeadAdjustment = function getLeadAdjustment(ix){
  return 0;
}
;
_.getPost = function getPost_3(n){
  if (n == this.inputCount)
    return this.point2;
  return this.inPosts[n];
}
;
_.getPostCount = function getPostCount_5(){
  return this.inputCount + 1;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_4(){
  return 1;
}
;
_.getXmlDumpType = function getXmlDumpType_2(){
  return $replace($replace($getName(this.___clazz), 'com.lushprojects.circuitjs1.client.', ''), 'GateElm', '');
}
;
_.hasGroundConnection = function hasGroundConnection_4(n1){
  return n1 == this.inputCount;
}
;
_.isInverting = function isInverting(){
  return false;
}
;
_.setHighVoltage = function setHighVoltage_1(hv){
  this.highVoltage = hv;
}
;
_.setPoints = function setPoints_5(){
  $setPoints_2(this);
}
;
_.stamp = function stamp_6(){
  $stampVoltageSource(ground, this.nodes[this.inputCount], this.voltSource_0);
}
;
_.validate = function validate_2(){
  return $validateRailNode(this, this.inputCount);
}
;
_.delayEndTime = 0;
_.gheight = 0;
_.gsize = 0;
_.gwidth = 0;
_.gwidth2 = 0;
_.highVoltage = 0;
_.hs2 = 0;
_.inputCount = 0;
_.lastOutput = false;
_.lastTime = 0;
_.oscillationCount = 0;
_.propagationDelay = 0;
_.ww = 0;
var Lcom_lushprojects_circuitjs1_client_GateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'GateElm', 38);
function AndGateElm(xa, ya, xb, yb, f, st){
  GateElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(176, 38, $intern_23, AndGateElm);
_.calcFunction = function calcFunction(){
  var f, i;
  f = true;
  for (i = 0; i != this.inputCount; i++)
    f = f & $getInput(this, i);
  return f;
}
;
_.getDumpType = function getDumpType_6(){
  return 150;
}
;
_.setPoints = function setPoints_6(){
  var triPoints;
  $setPoints_2(this);
  triPoints = $newPointArray(5);
  $interpPoint2(this.lead1, this.lead2, triPoints[0], triPoints[4], 0, this.hs2);
  $interpPoint2(this.lead1, this.lead2, triPoints[1], triPoints[3], 0.5, this.hs2);
  $interpPoint_1(this.lead1, this.lead2, triPoints[2], 0.5);
  $createPolygon_1(triPoints);
  if (this.isInverting()) {
    $interpPoint(this.point1, this.point2, 0.5 + (this.ww + 4) / this.dn);
    this.lead2 = $interpPoint(this.point1, this.point2, 0.5 + (this.ww + 8) / this.dn);
  }
}
;
var Lcom_lushprojects_circuitjs1_client_AndGateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AndGateElm', 176);
function $dumpXml_0(this$static, elem){
  dumpAttr_1(elem, 'x', this$static.x_0 + ' ' + this$static.y_0 + ' ' + this$static.x2 + ' ' + this$static.y2);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr_0(elem, 'wf', this$static.waveform);
  this$static.waveform != 0 && dumpAttr(elem, 'fr', this$static.frequency);
  dumpAttr(elem, 'maxv', this$static.maxVoltage);
  this$static.bias != 0 && dumpAttr(elem, 'bias', this$static.bias);
  this$static.phaseShift != 0 && dumpAttr(elem, 'phaseShift', this$static.phaseShift);
  this$static.dutyCycle != 0.5 && dumpAttr(elem, 'dutyCycle', this$static.dutyCycle);
  this$static.riseTime != 0 && dumpAttr(elem, 'riseTime', this$static.riseTime);
  this$static.internalResistance != 0 && dumpAttr(elem, 'ir', this$static.internalResistance);
}

function $triangleFunc(x_0){
  if (x_0 < $intern_24)
    return x_0 * $intern_25 - 1;
  return 1 - (x_0 - $intern_24) * $intern_25;
}

function VoltageElm(){
  CircuitElm.call(this, 0, 0);
  this.waveform = 0;
  this.maxVoltage = 5;
  this.frequency = 60;
  this.dutyCycle = 0.5;
  this.flags |= 16;
  this.freqTimeZero = 0;
}

function VoltageElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.maxVoltage = 5;
  this.frequency = 40;
  this.waveform = 0;
  this.dutyCycle = 0.5;
  try {
    this.waveform = (new Integer_0($nextToken(st))).value_0;
    this.frequency = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.maxVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.bias = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.phaseShift = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.dutyCycle = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  if ((this.flags & 2) != 0) {
    this.flags &= -3;
    this.phaseShift = $intern_26;
  }
  (this.flags & 4) == 0 && this.waveform == 5 && (this.dutyCycle = 0.15915494309189535);
  this.freqTimeZero = 0;
}

defineClass(20, 4, $intern_27, VoltageElm_0);
_.doStep = function doStep_6(){
  this.waveform != 0 && $updateVoltageSource(this.voltSource_0, this.getVoltage());
}
;
_.dumpXml = function dumpXml_6(doc, elem){
  $dumpXml_0(this, elem);
}
;
_.getDumpType = function getDumpType_7(){
  return 118;
}
;
_.getInternalNodeCount = function getInternalNodeCount_0(){
  return this.internalResistance > 0?1:0;
}
;
_.getPower = function getPower_2(){
  return -this.getVoltageDiff() * this.current_1;
}
;
_.getVoltage = function getVoltage(){
  var dutyPhase, halfRise, risePhase, t, w, wm;
  if (this.waveform != 0 && app.dcAnalysisFlag)
    return this.bias;
  w = $intern_19 * (sim.t - this.freqTimeZero) * this.frequency + this.phaseShift;
  switch (this.waveform) {
    case 0:
      return this.maxVoltage + this.bias;
    case 1:
      return $wnd.Math.sin(w) * this.maxVoltage + this.bias;
    case 2:
      {
        wm = w % $intern_19;
        dutyPhase = $intern_19 * this.dutyCycle;
        if (this.riseTime > 0) {
          risePhase = this.riseTime * this.frequency * 2 * $intern_24;
          halfRise = risePhase / 2;
          if (wm < halfRise) {
            t = (wm + halfRise) / risePhase;
            return this.bias + this.maxVoltage * (2 * t - 1);
          }
           else if (wm < dutyPhase - halfRise)
            return this.bias + this.maxVoltage;
          else if (wm < dutyPhase + halfRise) {
            t = (wm - dutyPhase + halfRise) / risePhase;
            return this.bias + this.maxVoltage * (1 - 2 * t);
          }
           else if (wm < $intern_19 - halfRise)
            return this.bias - this.maxVoltage;
          else {
            t = (wm - ($intern_19 - halfRise)) / risePhase;
            return this.bias + this.maxVoltage * (2 * t - 1);
          }
        }
        return this.bias + (wm > dutyPhase?-this.maxVoltage:this.maxVoltage);
      }

    case 3:
      return this.bias + $triangleFunc(w % $intern_19) * this.maxVoltage;
    case 4:
      return this.bias + w % $intern_19 * (this.maxVoltage / $intern_24) - this.maxVoltage;
    case 5:
      {
        wm = w % $intern_19;
        dutyPhase = $intern_19 * this.dutyCycle;
        if (this.riseTime > 0) {
          risePhase = this.riseTime * this.frequency * 2 * $intern_24;
          halfRise = risePhase / 2;
          if (wm < halfRise) {
            t = (wm + halfRise) / risePhase;
            return this.bias + this.maxVoltage * t;
          }
           else if (wm < dutyPhase - halfRise)
            return this.bias + this.maxVoltage;
          else if (wm < dutyPhase + halfRise) {
            t = (wm - dutyPhase + halfRise) / risePhase;
            return this.bias + this.maxVoltage * (1 - t);
          }
           else if (wm < $intern_19 - halfRise)
            return this.bias;
          else {
            t = (wm - ($intern_19 - halfRise)) / risePhase;
            return this.bias + this.maxVoltage * t;
          }
        }
        return wm < dutyPhase?this.maxVoltage + this.bias:this.bias;
      }

    case 6:
      return this.noiseValue;
    default:return 0;
  }
}
;
_.getVoltageDiff = function getVoltageDiff_2(){
  return this.volts[1] - this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_5(){
  return 1;
}
;
_.reset_0 = function reset_4(){
  this.freqTimeZero = 0;
}
;
_.setPoints = function setPoints_7(){
  $setPoints(this);
  this.waveform == 0 && (this.flags & 8) != 0?$calcLeads(this, 34):$calcLeads(this, this.waveform == 0 || this.waveform == 7?8:34);
}
;
_.setVoltageSource = function setVoltageSource_2(n, v){
  this.voltSource_0 = v;
  this.internalResistance > 0?$setNodes(v, this.nodes[0], this.nodes[2]):$setNodes(v, this.nodes[0], this.nodes[1]);
}
;
_.stamp = function stamp_7(){
  var vsNode2;
  vsNode2 = this.internalResistance > 0?this.nodes[2]:this.nodes[1];
  this.waveform == 0?$stampVoltageSource_0(this.nodes[0], vsNode2, this.voltSource_0, this.getVoltage()):$stampVoltageSource(this.nodes[0], vsNode2, this.voltSource_0);
  this.internalResistance > 0 && $stampResistor(this.nodes[2], this.nodes[1], this.internalResistance);
}
;
_.stepFinished = function stepFinished_1(){
  this.waveform == 6 && (this.noiseValue = ($nextDouble(app.random) * 2 - 1) * this.maxVoltage + this.bias);
}
;
_.validate = function validate_3(){
  var fpi;
  if (this.internalResistance > 0)
    return true;
  if (this.getPostCount() == 2) {
    fpi = new FindPathInfo(2, this, this.nodes[1], sim);
    if ($findPath(fpi, this.nodes[0])) {
      this.internalResistance = $intern_28;
      return false;
    }
  }
  return true;
}
;
_.bias = 0;
_.dutyCycle = 0;
_.freqTimeZero = 0;
_.frequency = 0;
_.internalResistance = 0;
_.maxVoltage = 0;
_.noiseValue = 0;
_.phaseShift = 0;
_.riseTime = 0;
_.waveform = 0;
var Lcom_lushprojects_circuitjs1_client_VoltageElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VoltageElm', 20);
function $validateRailNode_0(this$static){
  var fpi;
  fpi = new FindPathInfo(2, this$static, this$static.nodes[0], sim);
  if ($findPath(fpi, ground)) {
    this$static.internalResistance = $intern_28;
    return false;
  }
  return true;
}

function RailElm(){
  VoltageElm.call(this);
}

function RailElm_0(xa, ya, xb, yb, f, st){
  VoltageElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(34, 20, $intern_29, RailElm, RailElm_0);
_.doStep = function doStep_7(){
  this.waveform != 0 && $updateVoltageSource(this.voltSource_0, this.getVoltage());
}
;
_.getDumpType = function getDumpType_8(){
  return 82;
}
;
_.getPostCount = function getPostCount_6(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_3(){
  return this.volts[0];
}
;
_.hasGroundConnection = function hasGroundConnection_5(n1){
  return true;
}
;
_.setPoints = function setPoints_8(){
  $setPoints(this);
  this.waveform == 0 && (this.flags & 8) != 0?$calcLeads(this, 34):$calcLeads(this, this.waveform == 0 || this.waveform == 7?8:34);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 17 / this.dn);
}
;
_.setVoltageSource = function setVoltageSource_3(n, v){
  this.voltSource_0 = v;
  this.internalResistance > 0?$setNodes(v, this.nodes[0], this.nodes[2]):$setNodes(v, this.nodes[0], this.nodes[1]);
  this.internalResistance > 0?$setNodes(v, ground, this.nodes[1]):$setNodes(v, ground, this.nodes[0]);
}
;
_.stamp = function stamp_8(){
  var vsNode;
  vsNode = this.internalResistance > 0?this.nodes[1]:this.nodes[0];
  this.waveform == 0?$stampVoltageSource_0(ground, vsNode, this.voltSource_0, this.getVoltage()):$stampVoltageSource(ground, vsNode, this.voltSource_0);
  this.internalResistance > 0 && $stampResistor(this.nodes[1], this.nodes[0], this.internalResistance);
}
;
_.validate = function validate_4(){
  return this.internalResistance > 0 || $validateRailNode_0(this);
}
;
var Lcom_lushprojects_circuitjs1_client_RailElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'RailElm', 34);
function AntennaElm(xa, ya, xb, yb, f, st){
  RailElm_0.call(this, xa, ya, xb, yb, f, st);
  this.waveform = 1;
}

defineClass(236, 34, $intern_29, AntennaElm);
_.getDumpType = function getDumpType_9(){
  return 65;
}
;
_.getVoltage = function getVoltage_0(){
  var fm;
  fm = 3 * $wnd.Math.sin(this.fmphase);
  return $wnd.Math.sin($intern_19 * sim.t * 3000) * (1.3 + $wnd.Math.sin($intern_19 * sim.t * 12)) * 3 + $wnd.Math.sin($intern_19 * sim.t * 2710) * (1.3 + $wnd.Math.sin($intern_19 * sim.t * 13)) * 3 + $wnd.Math.sin($intern_19 * sim.t * 2433) * (1.3 + $wnd.Math.sin($intern_19 * sim.t * 14)) * 3 + fm;
}
;
_.stepFinished = function stepFinished_2(){
  this.fmphase += $intern_19 * (2200 + $wnd.Math.sin($intern_19 * sim.t * 13) * 100) * sim.timeStep_0;
}
;
_.fmphase = 0;
var Lcom_lushprojects_circuitjs1_client_AntennaElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AntennaElm', 236);
function $reset_1(this$static){
  this$static.dataPtr = 0;
  this$static.dataFull = false;
  this$static.dataSampleCount = 0;
  this$static.nextDataSample = 0;
  this$static.dataSample = 0;
}

function AudioOutputElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.dataSampleCount = 0;
  this.nextDataSample = 0;
  this.duration = __parseAndValidateDouble($nextToken(st));
  this.samplingRate = __parseAndValidateInt($nextToken(st), 10);
  this.labelNum = __parseAndValidateInt($nextToken(st), 10);
  this.dataCount = round_int(this.samplingRate * this.duration);
  this.data_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, this.dataCount, 15, 1);
  this.dataStart = sim.t;
  this.dataPtr = 0;
  this.dataFull = false;
  this.sampleStep = 1 / this.samplingRate;
  this.nextDataSample = sim.t + this.sampleStep;
}

defineClass(49, 4, {49:1, 4:1, 7:1}, AudioOutputElm);
_.dumpXml = function dumpXml_7(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'du', this.duration);
  dumpAttr_0(elem, 'sa', this.samplingRate);
  dumpAttr_0(elem, 'la', this.labelNum);
}
;
_.getDumpType = function getDumpType_10(){
  return 211;
}
;
_.getPostCount = function getPostCount_7(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_4(){
  return this.volts[0];
}
;
_.getXmlDumpType = function getXmlDumpType_3(){
  return 'aout';
}
;
_.reset_0 = function reset_5(){
  $reset_1(this);
}
;
_.setPoints = function setPoints_9(){
  $setPoints(this);
  this.lead1 = new Point;
}
;
_.stepFinished = function stepFinished_3(){
  this.dataSample += this.volts[0];
  ++this.dataSampleCount;
  if (sim.t >= this.nextDataSample) {
    this.nextDataSample += this.sampleStep;
    this.data_0[this.dataPtr++] = this.dataSample / this.dataSampleCount;
    this.dataSampleCount = 0;
    this.dataSample = 0;
    if (this.dataPtr >= this.dataCount) {
      this.dataPtr = 0;
      this.dataFull = true;
    }
  }
}
;
_.dataCount = 0;
_.dataFull = false;
_.dataPtr = 0;
_.dataSample = 0;
_.dataSampleCount = 0;
_.dataStart = 0;
_.duration = 0;
_.labelNum = 0;
_.nextDataSample = 0;
_.sampleStep = 0;
_.samplingRate = 0;
var Lcom_lushprojects_circuitjs1_client_AudioOutputElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'AudioOutputElm', 49);
function $dumpXml_1(this$static, elem){
  dumpAttr_1(elem, 'x', this$static.x_0 + ' ' + this$static.y_0 + ' ' + this$static.x2 + ' ' + this$static.y2);
  dumpAttr_0(elem, 'f', this$static.flags);
  this$static.position != 0 && dumpAttr_0(elem, 'p', this$static.position);
  this$static.momentary && dumpAttr_2(elem, 'mm', this$static.momentary);
  this$static.label_0 != null && dumpAttr_1(elem, 'lab', this$static.label_0);
  this$static.keyShortcut != null && dumpAttr_1(elem, 'key', this$static.keyShortcut);
  this$static.resistance != 0 && dumpAttr(elem, 'r', this$static.resistance);
}

function $setPoints_3(this$static){
  $setPoints(this$static);
  $calcLeads(this$static, 32);
  new Point;
  new Point;
  if ((this$static.flags & 2) != 0) {
    this$static.extraPoints = $newPointArray(7);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[0], 0.5, 8);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[1], 0.5, 24);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[2], 0.4, 24);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[3], 0.6, 24);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[4], 0.5, 19);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[5], 0.4, 16);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.extraPoints[6], 0.5, 13);
  }
}

function SwitchElm(xa, ya, xb, yb, f, st){
  var str;
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  str = $nextToken(st);
  $compareTo(str, 'true') == 0?(this.position = instanceOf(this, 59)?0:1):$compareTo(str, 'false') == 0?(this.position = instanceOf(this, 59)?1:0):(this.position = (new Integer_0(str)).value_0);
  this.momentary = $booleanValue(($clinit_Boolean() , $equalsIgnoreCase($nextToken(st))));
  this.label_0 = null;
  (this.flags & 4) != 0 && (this.label_0 = unescape_0($nextToken(st)));
}

defineClass(23, 4, $intern_30, SwitchElm);
_.calculateCurrent = function calculateCurrent_3(){
  this.position == 1?(this.current_1 = 0):this.resistance > 0?(this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance):this.inComposite && (this.current_1 = (this.volts[0] - this.volts[1]) / $intern_28);
}
;
_.dumpXml = function dumpXml_8(doc, elem){
  $dumpXml_1(this, elem);
}
;
_.getConnection = function getConnection_5(n1, n2){
  return this.position == 0;
}
;
_.getDumpType = function getDumpType_11(){
  return 115;
}
;
_.isRemovableWire = function isRemovableWire_0(){
  return this.position == 0 && !this.inComposite && this.resistance == 0;
}
;
_.isWireEquivalent = function isWireEquivalent_1(){
  return this.position == 0 && !this.inComposite && this.resistance == 0;
}
;
_.setPoints = function setPoints_10(){
  $setPoints_3(this);
}
;
_.stamp = function stamp_9(){
  this.position == 0 && (this.resistance > 0?$stampResistor(this.nodes[0], this.nodes[1], this.resistance):this.inComposite && $stampResistor(this.nodes[0], this.nodes[1], $intern_28));
}
;
_.momentary = false;
_.position = 0;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_SwitchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SwitchElm', 23);
function BusLogicInputElm(xx, yy){
  CircuitElm.call(this, xx, yy);
  this.momentary = false;
  this.position = 0;
  this.label_0 = null;
  this.keyShortcut = null;
  this.busWidth = 4;
  this.value_0 = 0;
  this.hiV = 5;
  this.loV = 0;
}

defineClass(239, 23, $intern_30, BusLogicInputElm);
_.calculateCurrent = function calculateCurrent_4(){
}
;
_.dumpXml = function dumpXml_9(doc, elem){
  $dumpXml_1(this, elem);
  dumpAttr_0(elem, 'bw', this.busWidth);
  this.value_0 != 0 && dumpAttr_0(elem, 'va', this.value_0);
  this.hiV != 5 && dumpAttr(elem, 'hi', this.hiV);
  this.loV != 0 && dumpAttr(elem, 'lo', this.loV);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_4(n){
  return this.currents_0[n];
}
;
_.getDumpType = function getDumpType_12(){
  return 0;
}
;
_.getPost = function getPost_4(n){
  return new Point_1(this.x_0, this.y_0, n);
}
;
_.getPostCount = function getPostCount_8(){
  return this.busWidth;
}
;
_.getPostWidth = function getPostWidth_1(n){
  return this.busWidth;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_6(){
  return this.busWidth;
}
;
_.getXmlDumpType = function getXmlDumpType_4(){
  return 'bli';
}
;
_.hasGroundConnection = function hasGroundConnection_6(n){
  return true;
}
;
_.isRemovableWire = function isRemovableWire_1(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent_2(){
  return false;
}
;
_.setCurrent = function setCurrent_1(vs, c){
  var i;
  for (i = 0; i < this.busWidth; i++)
    if (this.voltageSources[i] == vs) {
      this.currents_0[i] = this.current_1 = c;
      break;
    }
}
;
_.setPoints = function setPoints_11(){
  $setPoints_3(this);
  this.lead1 = new Point;
}
;
_.setVoltageSource = function setVoltageSource_4(n, v){
  if (this.voltageSources == null || this.voltageSources.length != this.busWidth) {
    this.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, this.busWidth, 0, 1);
    this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, this.busWidth, 15, 1);
  }
  this.voltageSources[n] = v;
}
;
_.stamp = function stamp_10(){
  var i, v;
  for (i = 0; i < this.busWidth; i++) {
    v = (this.value_0 & 1 << i) != 0?this.hiV:this.loV;
    $stampVoltageSource_0(ground, this.nodes[i], this.voltageSources[i], v);
  }
}
;
_.busWidth = 0;
_.hiV = 0;
_.loV = 0;
_.value_0 = 0;
var Lcom_lushprojects_circuitjs1_client_BusLogicInputElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'BusLogicInputElm', 239);
function BusSplitterElm(xa, ya, xb, yb, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, 0, st);
}

defineClass(147, 10, {147:1, 10:1, 4:1, 7:1}, BusSplitterElm);
_.getBusWidth = function getBusWidth_0(){
  return this.bits;
}
;
_.getConnectedPost_0 = function getConnectedPost_1(n){
  return $getPost_0(this, n + this.bits);
}
;
_.getConnection = function getConnection_6(n1, n2){
  return $wnd.Math.abs(n1 - n2) == this.bits;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_5(n){
  if (n < this.bits)
    return -this.currents_0[n];
  return this.currents_0[n - this.bits];
}
;
_.getDumpType = function getDumpType_13(){
  return 433;
}
;
_.getPostCount = function getPostCount_9(){
  return this.bits * 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_7(){
  return 0;
}
;
_.getXmlDumpType = function getXmlDumpType_5(){
  return 'bs';
}
;
_.isRemovableWire = function isRemovableWire_2(){
  return true;
}
;
_.isWireEquivalent = function isWireEquivalent_3(){
  return true;
}
;
_.needsBits = function needsBits_1(){
  return true;
}
;
_.setWireCurrent = function setWireCurrent_0(bit, c){
  var i, total;
  this.currents_0[bit] = c;
  this.pins[bit + this.bits].current_0 = c;
  total = 0;
  for (i = 0; i < this.bits; i++)
    total += this.currents_0[i];
  this.pins[0].current_0 = -total;
}
;
_.setupPins = function setupPins_1(){
  var i, i0, ii;
  this.sizeX = 2;
  this.sizeY = this.bits;
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, this.bits, 15, 1);
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this.bits * 2, 0, 1);
  for (i0 = 0; i0 != this.bits; i0++) {
    this.pins[i0] = new ChipElm$Pin(this, 0, 2, 'Bus');
    this.pins[i0].busWidth = this.bits;
    this.pins[i0].busZ = i0;
  }
  for (i = 0; i != this.bits; i++) {
    ii = i + this.bits;
    this.pins[ii] = new ChipElm$Pin(this, this.bits - 1 - i, 3, '' + i);
  }
}
;
var Lcom_lushprojects_circuitjs1_client_BusSplitterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'BusSplitterElm', 147);
function $setupPins_0(this$static){
  var dataY;
  this$static.dataBits == 0 && (this$static.dataBits = 4);
  this$static.sizeX = 2;
  dataY = this$static.bitOrder == 2?1:this$static.dataBits;
  this$static.sizeY = dataY + 2;
  this$static.bits = this$static.dataBits;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 2 + 2 * this$static.dataBits, 0, 1);
  this$static.pins[0] = new ChipElm$Pin(this$static, 0, 2, 'OE');
  this$static.pins[1] = new ChipElm$Pin(this$static, 0, 3, 'DIR');
  this$static.aNodes = 2;
  this$static.bNodes = 2 + this$static.dataBits;
  this$static.intNodes = 2 + 2 * this$static.dataBits;
  $makeBitPins(this$static, this$static.dataBits, this$static.sizeY - dataY, 2, this$static.aNodes, 'A', false, false, true);
  $makeBitPins(this$static, this$static.dataBits, this$static.sizeY - dataY, 3, this$static.bNodes, 'B', false, false, true);
  $allocNodes(this$static);
}

function BusTransceiverElm(xx, yy){
  $clinit_ChipElm();
  ChipElm.call(this, xx, yy);
  this.dataBits = 4;
  $setupPins_0(this);
}

defineClass(229, 10, $intern_18, BusTransceiverElm);
_.defaultBitCount = function defaultBitCount_0(){
  return 4;
}
;
_.doStep = function doStep_8(){
  var dirAtoB, i, outputEnabled, rDst, srcVal;
  outputEnabled = this.volts[0] < this.highVoltage / 2;
  dirAtoB = this.volts[1] > this.highVoltage / 2;
  for (i = 0; i < this.dataBits; i++) {
    dirAtoB?(srcVal = this.volts[this.aNodes + i] > this.highVoltage / 2):(srcVal = this.volts[this.bNodes + i] > this.highVoltage / 2);
    $updateVoltageSource(this.vSources[i], srcVal?this.highVoltage:0);
    rDst = outputEnabled?1:$intern_20;
    if (dirAtoB) {
      $stampResistor(this.nodes[this.intNodes + i], this.nodes[this.aNodes + i], $intern_31);
      $stampResistor(this.nodes[this.intNodes + i], this.nodes[this.bNodes + i], rDst);
    }
     else {
      $stampResistor(this.nodes[this.intNodes + i], this.nodes[this.aNodes + i], rDst);
      $stampResistor(this.nodes[this.intNodes + i], this.nodes[this.bNodes + i], $intern_31);
    }
  }
}
;
_.dumpXml = function dumpXml_10(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'db', this.dataBits);
}
;
_.getInternalNodeCount = function getInternalNodeCount_1(){
  return this.dataBits;
}
;
_.getMatrixConnection = function getMatrixConnection_1(n1, n2){
  var i;
  for (i = 0; i < this.dataBits; i++) {
    if ($comparePair(n1, n2, this.intNodes + i, this.aNodes + i))
      return true;
    if ($comparePair(n1, n2, this.intNodes + i, this.bNodes + i))
      return true;
  }
  return false;
}
;
_.getPostCount = function getPostCount_10(){
  return 2 + 2 * this.dataBits;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_8(){
  return this.dataBits;
}
;
_.nonLinear_0 = function nonLinear_2(){
  return true;
}
;
_.setVoltageSource = function setVoltageSource_5(j, vs){
  (this.vSources == null || this.vSources.length != this.dataBits) && (this.vSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, this.dataBits, 0, 1));
  this.vSources[j] = vs;
  $setNodes(vs, ground, this.nodes[this.intNodes + j]);
}
;
_.setupPins = function setupPins_2(){
  $setupPins_0(this);
}
;
_.stamp = function stamp_11(){
  var i;
  for (i = 0; i < this.dataBits; i++) {
    $stampVoltageSource(ground, this.nodes[this.intNodes + i], this.vSources[i]);
  }
}
;
_.aNodes = 0;
_.bNodes = 0;
_.dataBits = 0;
_.intNodes = 0;
var Lcom_lushprojects_circuitjs1_client_BusTransceiverElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'BusTransceiverElm', 229);
function CC2Elm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.gain = $doubleValue(__parseAndValidateDouble($nextToken(st)));
}

defineClass(115, 10, {115:1, 10:1, 4:1, 7:1}, CC2Elm);
_.calculateCurrent = function calculateCurrent_5(){
  this.pins[2].current_0 = this.pins[0].current_0 * this.gain;
}
;
_.dumpXml = function dumpXml_11(doc, elem){
  $dumpXml(this, elem);
  dumpAttr(elem, 'ga', this.gain);
}
;
_.getDumpType = function getDumpType_14(){
  return 179;
}
;
_.getMatrixConnection = function getMatrixConnection_2(n1, n2){
  return true;
}
;
_.getPostCount = function getPostCount_11(){
  return 3;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_9(){
  return 1;
}
;
_.setupPins = function setupPins_3(){
  this.sizeX = 2;
  this.sizeY = 3;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 3, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'X');
  this.pins[0].output = true;
  this.pins[1] = new ChipElm$Pin(this, 2, 2, 'Y');
  this.pins[2] = new ChipElm$Pin(this, 1, 3, 'Z');
}
;
_.stamp = function stamp_12(){
  $stampVoltageSource(ground, this.nodes[0], this.pins[0].voltSource);
  $stampVCVS(ground, this.nodes[1], 1, this.pins[0].voltSource);
  $stampCCCS(ground, this.nodes[2], this.pins[0].voltSource, this.gain);
}
;
_.gain = 0;
var Lcom_lushprojects_circuitjs1_client_CC2Elm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CC2Elm', 115);
function $getConvergeLimit(){
  if (sim.subIterations < 10)
    return $intern_28;
  if (sim.subIterations < 200)
    return $intern_32;
  return 0.1;
}

function $parseExpr(this$static){
  var err, parser;
  parser = new ExprParser(this$static.exprString);
  this$static.expr = $parseExpression(parser);
  err = parser.err;
  if (err != null) {
    null.$_nullMethod();
    null.$_nullMethod(LS('Parse error in expression') + ': ' + this$static.exprString + ': ' + err);
  }
}

function $setExpr(this$static, expr){
  this$static.exprString = expr;
  $parseExpr(this$static);
}

function VCCSElm(){
  $clinit_ChipElm();
  ChipElm.call(this, 0, 0);
  this.inputCount = 2;
  this.exprString = '.1*(a-b)';
  $parseExpr(this);
  this.setupPins();
}

function VCCSElm_0(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.inputCount = __parseAndValidateInt($nextToken(st), 10);
  this.exprString = unescape_0($nextToken(st));
  $parseExpr(this);
  this.setupPins();
}

defineClass(33, 10, $intern_33, VCCSElm, VCCSElm_0);
_.doStep = function doStep_9(){
  var convergeLimit, dv, dx, i, rs, v, v0, v2;
  if (this.broken) {
    this.pins[this.inputCount].current_0 = 0;
    this.pins[this.inputCount + 1].current_0 = 0;
    $stampResistor(this.nodes[this.inputCount], this.nodes[this.inputCount + 1], $intern_31);
    return;
  }
  convergeLimit = $getConvergeLimit();
  for (i = 0; i != this.inputCount; i++) {
    $wnd.Math.abs(this.volts[i] - this.lastVolts[i]) > convergeLimit && (sim.converged = false);
  }
  if (this.expr) {
    for (i = 0; i != this.inputCount; i++)
      this.exprState.values_0[i] = this.volts[i];
    this.exprState.t = sim.t;
    v0 = -$eval(this.expr, this.exprState);
    rs = v0;
    for (i = 0; i != this.inputCount; i++) {
      dv = this.volts[i] - this.lastVolts[i];
      $wnd.Math.abs(dv) < $intern_34 && (dv = $intern_34);
      this.exprState.values_0[i] = this.volts[i];
      v = -$eval(this.expr, this.exprState);
      this.exprState.values_0[i] = this.volts[i] - dv;
      v2 = -$eval(this.expr, this.exprState);
      dx = (v - v2) / dv;
      $wnd.Math.abs(dx) < $intern_34 && (dx = dx > 0?$intern_34:$intern_35);
      $stampVCCurrentSource(this.nodes[this.inputCount], this.nodes[this.inputCount + 1], this.nodes[i], ground, dx);
      rs -= dx * this.volts[i];
      this.exprState.values_0[i] = this.volts[i];
    }
    $stampCurrentSource(this.nodes[this.inputCount], this.nodes[this.inputCount + 1], rs);
    this.pins[this.inputCount].current_0 = -v0;
    this.pins[this.inputCount + 1].current_0 = v0;
  }
  for (i = 0; i != this.inputCount; i++)
    this.lastVolts[i] = this.volts[i];
}
;
_.dumpXml = function dumpXml_12(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'ic', this.inputCount);
  dumpAttr_1(elem, 'ex', this.exprString);
}
;
_.getConnection = function getConnection_7(n1, n2){
  return $comparePair(this.inputCount, this.inputCount + 1, n1, n2);
}
;
_.getDumpType = function getDumpType_15(){
  return 213;
}
;
_.getMatrixConnection = function getMatrixConnection_3(n1, n2){
  return true;
}
;
_.getPostCount = function getPostCount_12(){
  return this.inputCount + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_10(){
  return 0;
}
;
_.hasCurrentOutput = function hasCurrentOutput(){
  return true;
}
;
_.hasGroundConnection = function hasGroundConnection_7(n1){
  return false;
}
;
_.nonLinear_0 = function nonLinear_3(){
  return true;
}
;
_.reset_0 = function reset_6(){
  $reset_0(this);
  $reset_5(this.exprState);
}
;
_.setupPins = function setupPins_4(){
  var i;
  this.sizeX = 2;
  this.sizeY = this.inputCount > 2?this.inputCount:2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this.inputCount + 2, 0, 1);
  for (i = 0; i != this.inputCount; i++)
    this.pins[i] = new ChipElm$Pin(this, i, 2, String.fromCharCode(65 + i & $intern_15));
  this.pins[this.inputCount] = new ChipElm$Pin(this, 0, 3, 'C+');
  this.pins[this.inputCount + 1] = new ChipElm$Pin(this, 1, 3, 'C-');
  this.lastVolts = initUnidimensionalArray(D_classLit, $intern_11, 5, this.inputCount, 15, 1);
  this.exprState = new ExprState;
  $allocNodes(this);
}
;
_.stamp = function stamp_13(){
}
;
_.stepFinished = function stepFinished_4(){
  $updateLastValues(this.exprState, this.pins[this.inputCount].current_0);
}
;
_.validate = function validate_5(){
  var fpi;
  fpi = new FindPathInfo(1, this, this.nodes[this.inputCount], sim);
  this.hasCurrentOutput() && !$findPath(fpi, this.nodes[1 + this.inputCount])?(this.broken = true):(this.broken = false);
  return true;
}
;
_.broken = false;
_.inputCount = 0;
var Lcom_lushprojects_circuitjs1_client_VCCSElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VCCSElm', 33);
function $setCurrentExprValue(this$static, n, cur){
  n == 0 && this$static.inputPairCount < 9 && (this$static.exprState.values_0[8] = cur);
  this$static.exprState.values_0[n] = cur;
}

function $setupPins_1(this$static){
  var i;
  this$static.sizeX = 2;
  this$static.sizeY = this$static.inputCount > 2?this$static.inputCount:2;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.inputCount + 2, 0, 1);
  this$static.inputPairCount = this$static.inputCount / 2 | 0;
  for (i = 0; i != this$static.inputPairCount; i++) {
    this$static.pins[i * 2] = new ChipElm$Pin(this$static, i * 2, 2, String.fromCharCode(65 + i & $intern_15) + '+');
    this$static.pins[i * 2 + 1] = new ChipElm$Pin(this$static, i * 2 + 1, 2, String.fromCharCode(65 + i & $intern_15) + '-');
    this$static.pins[i * 2 + 1].output = true;
  }
  this$static.pins[i * 2] = new ChipElm$Pin(this$static, 0, 3, 'O+');
  this$static.pins[i * 2].output = true;
  this$static.pins[i * 2 + 1] = new ChipElm$Pin(this$static, 1, 3, 'O-');
  this$static.exprState = new ExprState;
  this$static.lastCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.inputPairCount + 1, 15, 1);
  $allocNodes(this$static);
}

function CCCSElm(){
  $clinit_ChipElm();
  VCCSElm.call(this);
  this.exprString = '2*a';
  $parseExpr(this);
}

function CCCSElm_0(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  VCCSElm_0.call(this, xa, ya, xb, yb, f, st);
  $setupPins_1(this);
}

defineClass(112, 33, {112:1, 10:1, 4:1, 7:1, 33:1}, CCCSElm, CCCSElm_0);
_.doStep = function doStep_10(){
  var convergeLimit, cur, dv, dx, i, rs, v, v0, v2;
  if (this.broken) {
    this.pins[this.inputCount].current_0 = 0;
    this.pins[this.inputCount + 1].current_0 = 0;
    $stampResistor(this.nodes[this.inputCount], this.nodes[this.inputCount + 1], $intern_31);
    return;
  }
  if ((this.flags & FLAG_SPICE) != 0) {
    for (i = 0; i != this.inputPairCount; i++)
      this.pins[i * 2 + 1].current_0 = this.voltageSources[i].current_1;
  }
  convergeLimit = $getConvergeLimit() * 0.1;
  for (i = 0; i <= this.inputPairCount; i++) {
    cur = this.pins[i * 2 + 1].current_0;
    $wnd.Math.abs(cur - this.lastCurrents[i]) > convergeLimit && (sim.converged = false);
  }
  for (i = 0; i <= this.inputPairCount; i++)
    this.lastCurrents[i] = this.pins[i * 2 + 1].current_0;
  if (this.expr) {
    for (i = 0; i != this.inputPairCount; i++)
      $setCurrentExprValue(this, i, this.pins[i * 2 + 1].current_0);
    this.exprState.t = sim.t;
    v0 = $eval(this.expr, this.exprState);
    rs = v0;
    this.pins[this.inputCount].current_0 = v0;
    this.pins[this.inputCount + 1].current_0 = -v0;
    for (i = 0; i != this.inputPairCount; i++) {
      cur = this.pins[i * 2 + 1].current_0;
      dv = cur - this.lastCurrents[i];
      $wnd.Math.abs(dv) < $intern_34 && (dv = $intern_34);
      i == 0 && this.inputPairCount < 9 && (this.exprState.values_0[8] = cur);
      this.exprState.values_0[i] = cur;
      v = $eval(this.expr, this.exprState);
      i == 0 && this.inputPairCount < 9 && (this.exprState.values_0[8] = cur - dv);
      this.exprState.values_0[i] = cur - dv;
      v2 = $eval(this.expr, this.exprState);
      dx = (v - v2) / dv;
      $wnd.Math.abs(dx) < $intern_34 && (dx = dx > 0?$intern_34:$intern_35);
      $stampCCCS(this.nodes[this.inputCount + 1], this.nodes[this.inputCount], this.pins[i * 2 + 1].voltSource, dx);
      rs -= dx * cur;
      i == 0 && this.inputPairCount < 9 && (this.exprState.values_0[8] = cur);
      this.exprState.values_0[i] = cur;
    }
    $stampCurrentSource(this.nodes[this.inputCount + 1], this.nodes[this.inputCount], rs);
  }
}
;
_.getConnection = function getConnection_8(n1, n2){
  return (n1 / 2 | 0) == (n2 / 2 | 0);
}
;
_.getDumpType = function getDumpType_16(){
  return 215;
}
;
_.getPostCount = function getPostCount_13(){
  return this.inputCount + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_11(){
  return (this.flags & FLAG_SPICE) != 0?0:this.inputPairCount;
}
;
_.hasCurrentOutput = function hasCurrentOutput_0(){
  return true;
}
;
_.setCurrent = function setCurrent_2(vs, c){
  var i;
  for (i = 0; i != this.inputCount; i += 2)
    if (this.pins[i + 1].voltSource == vs) {
      this.pins[i].current_0 = -c;
      this.pins[i + 1].current_0 = c;
      return;
    }
}
;
_.setParentList = function setParentList_0(elmList){
  var ce, i, j;
  if ((this.flags & FLAG_SPICE) == 0)
    return;
  this.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageElm_2_classLit, $intern_10, 20, this.inputPairCount, 0, 1);
  for (i = 0; i != this.inputCount; i += 2) {
    for (j = 0; j != elmList.arrayList.array.length; j++) {
      ce = (checkArrayElementIndex(j, elmList.arrayList.array.length) , castTo($get_0(elmList.arrayList, j), 4));
      if (!instanceOf(ce, 20))
        continue;
      ce.nodes[0] == this.nodes[i] && ce.nodes[1] == this.nodes[i + 1] && (this.voltageSources[i / 2 | 0] = castTo(ce, 20));
    }
  }
}
;
_.setVoltageSource = function setVoltageSource_6(j, vs){
  if ((this.flags & FLAG_SPICE) != 0)
    this.pins[this.inputCount].voltSource = vs;
  else {
    $setVoltageSource(this, j, vs);
    $setNodes(vs, this.nodes[j * 2], this.nodes[j * 2 + 1]);
  }
}
;
_.setupPins = function setupPins_5(){
  $setupPins_1(this);
}
;
_.stamp = function stamp_14(){
  var i, vn1;
  if ((this.flags & FLAG_SPICE) != 0) {
    for (i = 0; i != this.inputCount; i += 2)
      this.pins[i + 1].voltSource = this.voltageSources[i / 2 | 0].voltSource_0;
  }
   else {
    for (i = 0; i != this.inputCount; i += 2) {
      vn1 = this.pins[i + 1].voltSource;
      $stampVoltageSource_0(this.nodes[i], this.nodes[i + 1], vn1, 0);
    }
  }
}
;
_.stepFinished = function stepFinished_5(){
  $updateLastValues(this.exprState, this.pins[this.inputCount].current_0);
}
;
_.inputPairCount = 0;
var FLAG_SPICE = 2;
var Lcom_lushprojects_circuitjs1_client_CCCSElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CCCSElm', 112);
function $setCurrentExprValue_0(this$static, n, cur){
  n == 0 && this$static.inputPairCount < 9 && (this$static.exprState.values_0[8] = cur);
  this$static.exprState.values_0[n] = cur;
}

function $setupPins_2(this$static){
  var i;
  this$static.sizeX = 2;
  this$static.sizeY = this$static.inputCount > 2?this$static.inputCount:2;
  this$static.inputPairCount = this$static.inputCount / 2 | 0;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.inputCount + 2, 0, 1);
  for (i = 0; i != this$static.inputPairCount; i++) {
    this$static.pins[i * 2] = new ChipElm$Pin(this$static, i * 2, 2, String.fromCharCode(65 + i & $intern_15) + '+');
    this$static.pins[i * 2 + 1] = new ChipElm$Pin(this$static, i * 2 + 1, 2, String.fromCharCode(65 + i & $intern_15) + '-');
    this$static.pins[i * 2 + 1].output = true;
  }
  this$static.pins[i * 2] = new ChipElm$Pin(this$static, 0, 3, 'V+');
  this$static.pins[i * 2].output = true;
  this$static.pins[i * 2 + 1] = new ChipElm$Pin(this$static, 1, 3, 'V-');
  this$static.exprState = new ExprState;
  this$static.lastCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.inputPairCount, 15, 1);
  $allocNodes(this$static);
}

function CCVSElm(){
  $clinit_ChipElm();
  VCCSElm.call(this);
  this.exprString = '2*a';
  $parseExpr(this);
}

function CCVSElm_0(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  VCCSElm_0.call(this, xa, ya, xb, yb, f, st);
  $setupPins_2(this);
}

defineClass(167, 33, $intern_33, CCVSElm, CCVSElm_0);
_.doStep = function doStep_11(){
  var convergeLimitCurrent, convergeLimitVoltage, cur, dv, dx, i, rs, v, v0, v2, vni, vno;
  if ((this.flags & FLAG_SPICE_0) != 0) {
    for (i = 0; i != this.inputPairCount; i++)
      this.pins[i * 2 + 1].current_0 = this.voltageSources[i].current_1;
  }
  convergeLimitCurrent = $getConvergeLimit() * 0.1;
  for (i = 0; i != this.inputPairCount; i++) {
    cur = this.pins[i * 2 + 1].current_0;
    $wnd.Math.abs(cur - this.lastCurrents[i]) > convergeLimitCurrent && (sim.converged = false);
  }
  convergeLimitVoltage = $getConvergeLimit();
  $wnd.Math.abs(this.volts[this.inputCount] - this.volts[this.inputCount + 1] - this.lastOutput) > convergeLimitVoltage && (sim.converged = false);
  vno = this.outputVS;
  if (this.expr) {
    for (i = 0; i != this.inputPairCount; i++)
      $setCurrentExprValue_0(this, i, this.pins[i * 2 + 1].current_0);
    this.exprState.t = sim.t;
    v0 = $eval(this.expr, this.exprState);
    rs = v0;
    for (i = 0; i != this.inputPairCount; i++) {
      cur = this.pins[i * 2 + 1].current_0;
      dv = cur - this.lastCurrents[i];
      vni = this.pins[i * 2 + 1].voltSource;
      $wnd.Math.abs(dv) < $intern_34 && $intern_34;
      i == 0 && this.inputPairCount < 9 && (this.exprState.values_0[8] = cur);
      this.exprState.values_0[i] = cur;
      v = $eval(this.expr, this.exprState);
      i == 0 && this.inputPairCount < 9 && (this.exprState.values_0[8] = cur - 1.0E-9);
      this.exprState.values_0[i] = cur - 1.0E-9;
      v2 = $eval(this.expr, this.exprState);
      dx = (v - v2) / 1.0E-9;
      $wnd.Math.abs(dx) < $intern_34 && (dx = dx > 0?$intern_34:$intern_35);
      $stampMatrix_2(vno, vni, -dx);
      rs -= dx * cur;
      i == 0 && this.inputPairCount < 9 && (this.exprState.values_0[8] = cur);
      this.exprState.values_0[i] = cur;
    }
    vno.matrix.rightSide[vno.row - 1] += rs;
  }
  for (i = 0; i != this.inputPairCount; i++)
    this.lastCurrents[i] = this.pins[i * 2 + 1].current_0;
  this.lastOutput = this.volts[this.inputCount] - this.volts[this.inputCount + 1];
}
;
_.getConnection = function getConnection_9(n1, n2){
  return (n1 / 2 | 0) == (n2 / 2 | 0);
}
;
_.getDumpType = function getDumpType_17(){
  return 214;
}
;
_.getPostCount = function getPostCount_14(){
  return this.inputCount + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_12(){
  return (this.flags & FLAG_SPICE_0) != 0?1:1 + this.inputPairCount;
}
;
_.hasCurrentOutput = function hasCurrentOutput_1(){
  return false;
}
;
_.setCurrent = function setCurrent_3(vs, c){
  var i;
  if ((this.flags & FLAG_SPICE_0) != 0) {
    i = this.inputCount;
  }
   else {
    for (i = 0; i != this.inputCount; i += 2)
      if (this.pins[i + 1].voltSource == vs) {
        this.pins[i].current_0 = -c;
        this.pins[i + 1].current_0 = c;
        return;
      }
  }
  if (this.pins[i].voltSource == vs) {
    this.pins[i].current_0 = c;
    this.pins[i + 1].current_0 = -c;
  }
}
;
_.setParentList = function setParentList_1(elmList){
  var ce, i, j;
  if ((this.flags & FLAG_SPICE_0) == 0)
    return;
  this.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageElm_2_classLit, $intern_10, 20, this.inputPairCount, 0, 1);
  for (i = 0; i != this.inputCount; i += 2) {
    for (j = 0; j != elmList.arrayList.array.length; j++) {
      ce = (checkArrayElementIndex(j, elmList.arrayList.array.length) , castTo($get_0(elmList.arrayList, j), 4));
      if (!instanceOf(ce, 20))
        continue;
      ce.nodes[0] == this.nodes[i] && ce.nodes[1] == this.nodes[i + 1] && (this.voltageSources[i / 2 | 0] = castTo(ce, 20));
    }
  }
}
;
_.setVoltageSource = function setVoltageSource_7(j, vs){
  if ((this.flags & FLAG_SPICE_0) != 0) {
    this.pins[this.inputCount].voltSource = vs;
    $setNodes(vs, this.nodes[this.inputCount + 1], this.nodes[this.inputCount]);
  }
   else {
    $setVoltageSource(this, j, vs);
    j < this.inputPairCount?$setNodes(vs, this.nodes[j * 2], this.nodes[j * 2 + 1]):$setNodes(vs, this.nodes[this.inputCount + 1], this.nodes[this.inputCount]);
  }
}
;
_.setupPins = function setupPins_6(){
  $setupPins_2(this);
}
;
_.stamp = function stamp_15(){
  var i, vn1, vn2;
  if ((this.flags & FLAG_SPICE_0) != 0) {
    for (i = 0; i != this.inputCount; i += 2)
      this.pins[i + 1].voltSource = this.voltageSources[i / 2 | 0].voltSource_0;
  }
   else {
    for (i = 0; i != this.inputCount; i += 2) {
      vn1 = this.pins[i + 1].voltSource;
      $stampVoltageSource_0(this.nodes[i], this.nodes[i + 1], vn1, 0);
    }
  }
  vn2 = this.pins[this.inputCount].voltSource;
  this.outputVS = vn2;
  $stampVoltageSource(this.nodes[this.inputCount + 1], this.nodes[this.inputCount], vn2);
}
;
_.stepFinished = function stepFinished_6(){
  var i;
  $updateLastValues(this.exprState, this.volts[this.inputCount] - this.volts[this.inputCount + 1]);
  for (i = 0; i != this.inputPairCount; i++)
    this.exprState.lastValues[i] = this.pins[i * 2 + 1].current_0;
}
;
_.inputPairCount = 0;
_.lastOutput = 0;
var FLAG_SPICE_0 = 2;
var Lcom_lushprojects_circuitjs1_client_CCVSElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CCVSElm', 167);
function $calculateCurrent(this$static){
  var voltdiff;
  voltdiff = this$static.volts[0] - this$static.volts[this$static.capNode2];
  if (app.dcAnalysisFlag) {
    this$static.current_1 = voltdiff / $intern_31;
    return;
  }
  this$static.compResistance > 0 && (this$static.current_1 = voltdiff / this$static.compResistance + this$static.curSourceValue);
}

function $dumpXml_2(this$static, elem){
  dumpAttr_1(elem, 'x', this$static.x_0 + ' ' + this$static.y_0 + ' ' + this$static.x2 + ' ' + this$static.y2);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr(elem, 'c', this$static.capacitance);
  dumpAttr(elem, 'iv', this$static.initialVoltage);
  dumpAttr(elem, 'sr', this$static.seriesResistance);
}

function $setCapacitance(this$static, c){
  this$static.capacitance = c;
}

function $setPoints_4(this$static){
  var f;
  $setPoints(this$static);
  f = (this$static.dn / 2 - 4) / this$static.dn;
  this$static.lead1 = $interpPoint(this$static.point1, this$static.point2, f);
  this$static.lead2 = $interpPoint(this$static.point1, this$static.point2, 1 - f);
  this$static.plate1 = $newPointArray(2);
  this$static.plate2 = $newPointArray(2);
  $interpPoint2(this$static.point1, this$static.point2, this$static.plate1[0], this$static.plate1[1], f, 12);
  $interpPoint2(this$static.point1, this$static.point2, this$static.plate2[0], this$static.plate2[1], 1 - f, 12);
}

function CapacitorElm(){
  CircuitElm.call(this, 0, 0);
  this.capacitance = 1.0E-5;
  this.initialVoltage = $intern_28;
}

function CapacitorElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.capacitance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.voltdiff = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.initialVoltage = $intern_28;
  try {
    this.initialVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    (this.flags & 4) != 0 && (this.seriesResistance = $doubleValue(__parseAndValidateDouble($nextToken(st))));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $allocNodes(this);
}

defineClass(42, 4, {42:1, 4:1, 7:1}, CapacitorElm, CapacitorElm_0);
_.calculateCurrent = function calculateCurrent_6(){
  $calculateCurrent(this);
}
;
_.doStep = function doStep_12(){
  if (app.dcAnalysisFlag)
    return;
  $stampCurrentSource(this.nodes[0], this.nodes[this.capNode2], this.curSourceValue);
}
;
_.dumpXml = function dumpXml_13(doc, elem){
  $dumpXml_2(this, elem);
}
;
_.getDumpType = function getDumpType_18(){
  return 99;
}
;
_.getInternalNodeCount = function getInternalNodeCount_2(){
  return !app.dcAnalysisFlag && this.seriesResistance > 0?1:0;
}
;
_.getScopeValue = function getScopeValue_0(x_0){
  if (x_0 == 8)
    return this.capacitance * this.voltdiff;
  return x_0 == 3?this.current_1:x_0 == 7?(this.volts[0] - this.volts[1]) * this.current_1:this.volts[0] - this.volts[1];
}
;
_.isIdealCapacitor_0 = function isIdealCapacitor_0(){
  return this.seriesResistance == 0;
}
;
_.isIdealCapacitor = function(){
  return this.isIdealCapacitor_0();
}
;
_.reset_0 = function reset_7(){
  $reset(this);
  this.current_1 = this.curSourceValue = 0;
  this.voltdiff = this.initialVoltage;
}
;
_.setNodeVoltage = function setNodeVoltage_0(n, c){
  this.volts[n] = c;
}
;
_.setPoints = function setPoints_12(){
  $setPoints_4(this);
}
;
_.stamp = function stamp_16(){
  if (app.dcAnalysisFlag) {
    $stampResistor(this.nodes[0], this.nodes[1], $intern_31);
    this.curSourceValue = 0;
    this.capNode2 = 1;
    return;
  }
  this.capNode2 = this.seriesResistance > 0?2:1;
  (this.flags & 2) == 0?(this.compResistance = sim.timeStep_0 / (2 * this.capacitance)):(this.compResistance = sim.timeStep_0 / this.capacitance);
  $stampResistor(this.nodes[0], this.nodes[this.capNode2], this.compResistance);
  this.seriesResistance > 0 && $stampResistor(this.nodes[1], this.nodes[2], this.seriesResistance);
}
;
_.startIteration = function startIteration_1(){
  (this.flags & 2) == 0?(this.curSourceValue = -this.voltdiff / this.compResistance - this.current_1):(this.curSourceValue = -this.voltdiff / this.compResistance);
}
;
_.stepFinished = function stepFinished_7(){
  this.voltdiff = this.volts[0] - this.volts[this.capNode2];
  $calculateCurrent(this);
}
;
_.validate = function validate_6(){
  var fpi;
  if (this.seriesResistance == 0) {
    fpi = new FindPathInfo(3, this, this.nodes[1], sim);
    if ($findPath(fpi, this.nodes[0])) {
      console.log(this + ' shorted');
      $reset(this);
      this.voltdiff = this.current_1 = this.curSourceValue = 0;
    }
     else {
      fpi = new FindPathInfo(4, this, this.nodes[1], sim);
      if ($findPath(fpi, this.nodes[0])) {
        this.seriesResistance = 0.1;
        return false;
      }
    }
  }
  return true;
}
;
_.capNode2 = 0;
_.capacitance = 0;
_.compResistance = 0;
_.curSourceValue = 0;
_.initialVoltage = 0;
_.seriesResistance = 0;
_.voltdiff = 0;
var Lcom_lushprojects_circuitjs1_client_CapacitorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CapacitorElm', 42);
function $fixName(this$static){
  var result;
  $startsWith(this$static.text_0, '/')?(this$static.text_0 = this$static.text_0.substr(1)):$startsWith(this$static.text_0, '#') && (this$static.text_0 = this$static.text_0.substr(1));
  result = $replaceAll(this$static.text_0, 'CLK:', '');
  if (result.length != this$static.text_0.length) {
    this$static.clock = true;
    this$static.text_0 = result;
  }
  result = $replaceAll(this$static.text_0, 'INV:', '');
  result.length != this$static.text_0.length && (this$static.text_0 = result);
  if ($compareTo(this$static.text_0.toLowerCase(), 'clk'.toLowerCase()) == 0) {
    this$static.text_0 = '';
    this$static.clock = true;
  }
}

function $setPoint(this$static, px, py, dx, dy, dax, day, sx, sy){
  var busExtra, xa, ya;
  if ((this$static.this$01.flags & 1024) != 0) {
    dx = -dx;
    dax = -dax;
    px += this$static.this$01.cspc2 * (this$static.this$01.flippedSizeX - 1);
    sx = -sx;
  }
  if ((this$static.this$01.flags & 2048) != 0) {
    dy = -dy;
    day = -day;
    py += this$static.this$01.cspc2 * (this$static.this$01.flippedSizeY - 1);
    sy = -sy;
  }
  xa = px + this$static.this$01.cspc2 * dx * this$static.pos + sx;
  ya = py + this$static.this$01.cspc2 * dy * this$static.pos + sy;
  this$static.post_0 = new Point_0(xa + dax * this$static.this$01.cspc2, ya + day * this$static.this$01.cspc2);
  busExtra = this$static.busWidth > 1?2:0;
  new Point_0(xa + dax * (this$static.this$01.cspc + busExtra), ya + day * (this$static.this$01.cspc + busExtra));
  this$static.textloc = new Point_0(xa, ya);
  this$static.post_0.z_0 = this$static.busZ;
  if (this$static.clock) {
    if (this$static.clockPointsX == null) {
      this$static.clockPointsX = initUnidimensionalArray(I_classLit, $intern_16, 5, 3, 15, 1);
      this$static.clockPointsY = initUnidimensionalArray(I_classLit, $intern_16, 5, 3, 15, 1);
    }
    this$static.clockPointsX[0] = xa + dax * this$static.this$01.cspc - (dx * this$static.this$01.cspc / 2 | 0);
    this$static.clockPointsY[0] = ya + day * this$static.this$01.cspc - (dy * this$static.this$01.cspc / 2 | 0);
    this$static.clockPointsX[1] = xa;
    this$static.clockPointsY[1] = ya;
    this$static.clockPointsX[2] = xa + dax * this$static.this$01.cspc + (dx * this$static.this$01.cspc / 2 | 0);
    this$static.clockPointsY[2] = ya + day * this$static.this$01.cspc + (dy * this$static.this$01.cspc / 2 | 0);
    if (this$static.text_0.length > 0) {
      this$static.clockPointsX[1] += dax * this$static.this$01.cspc / 2 | 0;
      this$static.clockPointsY[1] += day * this$static.this$01.cspc / 2 | 0;
      this$static.textloc.x_0 -= dax * this$static.this$01.cspc / 2 | 0;
      this$static.textloc.y_0 -= day * this$static.this$01.cspc / 4 | 0;
    }
  }
   else {
    this$static.clockPointsX = null;
    this$static.clockPointsY = null;
  }
}

function ChipElm$Pin(this$0, p, s, t){
  this.this$01 = this$0;
  this.pos = p;
  this.side0 = this.side = s;
  this.text_0 = t;
}

defineClass(6, 1, {6:1}, ChipElm$Pin);
_.busWidth = 1;
_.busZ = 0;
_.clock = false;
_.current_0 = 0;
_.output = false;
_.pos = 0;
_.side = 0;
_.side0 = 0;
_.state = false;
_.value_0 = false;
var Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ChipElm/Pin', 6);
function $getIterCount(){
  if (null.$_nullMethod() == 0)
    return 0;
  return 0.1 * $wnd.Math.exp((null.$_nullMethod() - 61) / 24);
}

function $getrand(this$static, x_0){
  var q;
  q = round_int($nextInternal(this$static.random, 32));
  q < 0 && (q = -q);
  return q % x_0;
}

function $setStopElm(this$static, msg){
  this$static.stopMessage = msg;
}

function $snapGrid_0(this$static, x_0){
  return x_0 + this$static.gridRound & this$static.gridMask;
}

function CirSim(){
  new Vector;
  new Vector;
  new Vector;
  this.sim = new SimulationManager(this);
}

function console_0(text_0){
  console.log(text_0);
}

function constructElement(n){
  var elm, ix, name_0;
  elm = $create(n);
  if (elm)
    return elm;
  if (n == 'VoltageElm')
    return new DCVoltageElm;
  if (n == 'TransistorElm')
    return new NTransistorElm;
  if (n == 'MosfetElm')
    return new NMosfetElm;
  if (n == 'JfetElm')
    return new NJfetElm;
  if (n == 'DarlingtonElm')
    return new NDarlingtonElm(0, 0);
  if (n == 'DecadeElm' || n == 'RingCounterElm')
    return new RingCounterElm;
  if (n == 'UserDefinedLogicElm' || n == 'CustomLogicElm')
    return new CustomLogicElm;
  if ($equals_0(n.substr(0, 19), 'CustomCompositeElm:')) {
    ix = $indexOf_0(n, fromCodePoint(58)) + 1;
    name_0 = n.substr(ix);
    return new CustomCompositeElm(name_0);
  }
  return null;
}

function createCe(tint, f, st){
  var name_0;
  if (tint == 110)
    return new NoiseElm(0, 0, 0, 0, f, st);
  name_0 = castToString($get(dumpTypeMap, valueOf(tint)));
  if (name_0 == null)
    return null;
  return $create_0(name_0, f, st);
}

defineClass(197, 1, {}, CirSim);
_.dcAnalysisFlag = false;
_.dumpMatrix = false;
_.gridMask = 0;
_.gridRound = 0;
_.gridSize = 0;
_.minFrameRate = 20;
_.simRunning = false;
var dumpTypeMap;
var Lcom_lushprojects_circuitjs1_client_CirSim_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CirSim', 197);
function CircuitMatrix(){
  this.nodeList = new Vector;
  this.voltageSourceList = new Vector;
}

defineClass(159, 1, {159:1}, CircuitMatrix);
_.nodeCount = 0;
_.nonLinear = false;
_.size_0 = 0;
var Lcom_lushprojects_circuitjs1_client_CircuitMatrix_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CircuitMatrix', 159);
function CircuitNode(){
  this.links_0 = new Vector;
}

defineClass(27, 1, {27:1}, CircuitNode);
_.toString_0 = function toString_9(){
  return 'node ' + this.index_0;
}
;
_.index_0 = 0;
_.internal = false;
_.row = 0;
var ground;
var Lcom_lushprojects_circuitjs1_client_CircuitNode_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CircuitNode', 27);
function CircuitNodeLink(){
}

defineClass(31, 1, {31:1}, CircuitNodeLink);
_.num = 0;
var Lcom_lushprojects_circuitjs1_client_CircuitNodeLink_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CircuitNodeLink', 31);
function $clinit_Color(){
  $clinit_Color = emptyMethod;
  new Color(255, 255, 255);
  new Color(192, 192, 192);
  new Color(128, 128, 128);
  new Color(128, 128, 128);
  new Color(64, 64, 64);
  new Color(64, 64, 64);
  new Color(0, 0, 0);
  new Color(255, 0, 0);
  new Color(255, 175, 175);
  new Color(255, 200, 0);
  new Color(255, 255, 0);
  new Color(0, 255, 0);
  new Color(255, 0, 255);
  new Color(0, 255, 255);
  new Color(0, 0, 255);
  new Color_0;
}

function Color(r, g, b){
  $clinit_Color();
  this.r = r;
  this.g = g;
  this.b = b;
}

function Color_0(){
  var bs, gs, rs;
  this.colorText = '';
  if ($equals_0(''.substr(0, 1), '#') && ''.length == 7) {
    rs = ''.substr(1, 2);
    gs = ''.substr(3, 2);
    bs = ''.substr(5, 2);
    this.r = __parseAndValidateInt(rs, 16);
    this.g = __parseAndValidateInt(gs, 16);
    this.b = __parseAndValidateInt(bs, 16);
  }
}

defineClass(25, 1, {}, Color, Color_0);
_.toString_0 = function toString_10(){
  if (this.colorText != null) {
    return this.colorText;
  }
  return 'red=' + this.r + ', green=' + this.g + ', blue=' + this.b;
}
;
_.b = 0;
_.colorText = null;
_.g = 0;
_.r = 0;
var Lcom_lushprojects_circuitjs1_client_Color_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Color', 25);
function $$init(this$static){
  this$static.numPosts = 0;
  this$static.numNodes = 0;
}

function $buildCompNodeList(this$static){
  var ce, cn, cnLink, compNodeHash, entry, entry$iterator, i, i0, i1, inodes, j, nodeOfThisPost, stNodes, thisPost;
  compNodeHash = new HashMap;
  this$static.compNodeList = new Vector;
  for (i0 = 0; i0 != this$static.compElmList.arrayList.array.length; i0++) {
    ce = castTo($get_2(this$static.compElmList, i0), 4);
    stNodes = new StringTokenizer_0(this$static.compNodeInfo[i0], ' +\t');
    thisPost = 0;
    while ($hasMoreTokens(stNodes)) {
      nodeOfThisPost = __parseAndValidateInt($nextToken(stNodes), 10);
      if (nodeOfThisPost == 0) {
        ce.setNode(thisPost, ground);
        ce.setNodeVoltage(thisPost, 0);
        ++thisPost;
        continue;
      }
      cnLink = new CircuitNodeLink;
      cnLink.num = thisPost;
      cnLink.elm = ce;
      if ($containsKey(compNodeHash, valueOf(nodeOfThisPost))) {
        cn = castTo($get(compNodeHash, valueOf(nodeOfThisPost)), 27);
        $add_2(cn.links_0, cnLink);
      }
       else {
        cn = new CircuitNode;
        $add_2(cn.links_0, cnLink);
        $put(compNodeHash, valueOf(nodeOfThisPost), cn);
      }
      ++thisPost;
    }
  }
  try {
    for (i1 = 0; i1 < this$static.extNodeIds.length; i1++) {
      if ($containsKey(compNodeHash, valueOf(this$static.extNodeIds[i1]))) {
        $add_2(this$static.compNodeList, castTo($get(compNodeHash, valueOf(this$static.extNodeIds[i1])), 27));
        $remove(compNodeHash, valueOf(this$static.extNodeIds[i1]));
      }
       else 
        throw toJs(new IllegalArgumentException);
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 12)) {
      this$static.compNodeList = null;
      return;
    }
     else 
      throw toJs($e0);
  }
  for (entry$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(compNodeHash)).this$01); entry$iterator.hasNext;) {
    entry = $next(entry$iterator);
    $add_2(this$static.compNodeList, castTo(entry.getValue(), 27));
  }
  for (i = 0; i != this$static.compElmList.arrayList.array.length; i++) {
    ce = castTo($get_2(this$static.compElmList, i), 4);
    inodes = ce.getInternalNodeCount();
    for (j = 0; j != inodes; j++) {
      cnLink = new CircuitNodeLink;
      cnLink.num = j + ce.getPostCount();
      cnLink.elm = ce;
      cn = new CircuitNode;
      $add_2(cn.links_0, cnLink);
      $add_2(this$static.compNodeList, cn);
    }
  }
  this$static.numNodes = this$static.compNodeList.arrayList.array.length;
}

function $getCurrentIntoNode(this$static, n){
  var c, cnLinks, i;
  c = 0;
  if (!this$static.compNodeList)
    return 0;
  cnLinks = castTo($get_2(this$static.compNodeList, n), 27).links_0;
  for (i = 0; i < cnLinks.arrayList.array.length; i++) {
    c += (checkArrayElementIndex(i, cnLinks.arrayList.array.length) , castTo($get_0(cnLinks.arrayList, i), 31)).elm.getCurrentIntoNode((checkArrayElementIndex(i, cnLinks.arrayList.array.length) , castTo($get_0(cnLinks.arrayList, i), 31)).num);
  }
  return c;
}

function $loadComposite(this$static, stIn, model, externalNodes){
  var ceType, dumpedCe, flags, line, modelLinet, newce, nodeInfoList, nodeStr, sp, stCe, tint;
  modelLinet = new StringTokenizer_0(model, '\r');
  this$static.compElmList = new Vector;
  nodeInfoList = new Vector;
  while ($hasMoreTokens(modelLinet)) {
    line = $nextToken(modelLinet);
    sp = $indexOf_0(line, fromCodePoint(32));
    ceType = line.substr(0, sp);
    nodeStr = line.substr(sp + 1);
    newce = constructElement(ceType);
    if (stIn) {
      tint = newce.getDumpType();
      dumpedCe = $nextToken(stIn);
      (this$static.flags & 1) != 0 && (dumpedCe = unescape_0(dumpedCe));
      stCe = new StringTokenizer_0(dumpedCe, (this$static.flags & 1) != 0?' ':'_');
      flags = (new Integer_0($nextToken(stCe))).value_0;
      newce = createCe(tint, flags, stCe);
    }
    if (!newce) {
      console.log('failed to create ' + ceType + ' in CompositeElm');
      continue;
    }
    instanceOf(newce, 43) && (castTo(newce, 43).flags |= 1);
    newce.inComposite = true;
    $add_2(this$static.compElmList, newce);
    $add(nodeInfoList.arrayList, nodeStr);
  }
  this$static.compNodeInfo = castTo($toArray_1(nodeInfoList, initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_36, 2, 0, 6, 1)), 74);
  this$static.extNodeIds = externalNodes;
  this$static.numPosts = this$static.numNodes = externalNodes.length;
  this$static.posts = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this$static.numPosts, 0, 1);
  this$static.flags |= 1;
}

function $loadCompositeXml(this$static, elmEntries, externalNodes){
  var childElem, childElem$iterator, nodeInfoList;
  this$static.compElmList = new Vector;
  nodeInfoList = new Vector;
  for (childElem$iterator = new ArrayList$1(elmEntries.arrayList); childElem$iterator.i < childElem$iterator.this$01.array.length;) {
    childElem = castTo($next_0(childElem$iterator), 55);
    getTagName(childElem.jsObject);
    null.$_nullMethod();
    continue;
  }
  this$static.compNodeInfo = castTo($toArray_1(nodeInfoList, initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_36, 2, 0, 6, 1)), 74);
  this$static.extNodeIds = externalNodes;
  this$static.numPosts = this$static.numNodes = externalNodes.length;
  this$static.posts = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this$static.numPosts, 0, 1);
  this$static.flags |= 1;
}

function $reset_2(this$static){
  var i;
  for (i = 0; i < this$static.compElmList.arrayList.array.length; i++)
    castTo($get_2(this$static.compElmList, i), 4).reset_0();
}

function $setPost(this$static, n, p){
  this$static.posts[n] = p;
}

function CompositeElm(xa, ya, xb, yb, f){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  $$init(this);
}

function CompositeElm_0(xa, ya, xb, yb, st, externalNodes){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  $$init(this);
  $loadComposite(this, st, 'DiodeElm 1 0\rDiodeElm 2 0\rCCCSElm 3 2 1 0\rOpAmpElm 1 0 4', externalNodes);
  $buildCompNodeList(this);
  $allocNodes(this);
}

function CompositeElm_1(xx, yy, s, externalNodes){
  CircuitElm.call(this, xx, yy);
  $$init(this);
  $loadComposite(this, null, s, externalNodes);
  $buildCompNodeList(this);
  $allocNodes(this);
}

defineClass(65, 4, $intern_14);
_.getChildElmList = function getChildElmList_0(){
  return this.compElmList;
}
;
_.getConnection_0 = function getConnection_10(n1, n2){
  return false;
}
;
_.getConnection = function(n1, n2){
  return this.getConnection_0(n1, n2);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_6(n){
  return $getCurrentIntoNode(this, n);
}
;
_.getInternalNodeCount = function getInternalNodeCount_3(){
  return this.numNodes - this.numPosts;
}
;
_.getPost = function getPost_5(n){
  return this.posts[n];
}
;
_.getPostCount = function getPostCount_15(){
  return this.numPosts;
}
;
_.getPower_0 = function getPower_3(){
  var i, power;
  power = 0;
  for (i = 0; i < this.compElmList.arrayList.array.length; i++)
    power += castTo($get_2(this.compElmList, i), 4).getPower();
  return power;
}
;
_.getPower = function(){
  return this.getPower_0();
}
;
_.hasGroundConnection_0 = function hasGroundConnection_8(n1){
  return false;
}
;
_.hasGroundConnection = function(n1){
  return this.hasGroundConnection_0(n1);
}
;
_.preStamp = function preStamp_0(){
  var ce, ce$iterator;
  for (ce$iterator = new ArrayList$1(this.compElmList.arrayList); ce$iterator.i < ce$iterator.this$01.array.length;) {
    ce = castTo($next_0(ce$iterator), 4);
    ce.preStamp();
  }
  $buildCompNodeList(this);
  $allocNodes(this);
}
;
_.reset_1 = function reset_8(){
  $reset_2(this);
}
;
_.reset_0 = function(){
  this.reset_1();
}
;
_.setNode_0 = function setNode_0(p, n){
  var cnLinks, i;
  this.nodes[p] = n;
  if (!this.compNodeList)
    return;
  cnLinks = castTo($get_2(this.compNodeList, p), 27).links_0;
  for (i = 0; i < cnLinks.arrayList.array.length; i++) {
    (checkArrayElementIndex(i, cnLinks.arrayList.array.length) , castTo($get_0(cnLinks.arrayList, i), 31)).elm.setNode((checkArrayElementIndex(i, cnLinks.arrayList.array.length) , castTo($get_0(cnLinks.arrayList, i), 31)).num, n);
  }
}
;
_.setNode = function(p, n){
  this.setNode_0(p, n);
}
;
_.stamp_0 = function stamp_17(){
  var ce, i;
  for (i = 0; i < this.compElmList.arrayList.array.length; i++) {
    ce = castTo($get_2(this.compElmList, i), 4);
    ce.setParentList(this.compElmList);
  }
}
;
_.stamp = function(){
  this.stamp_0();
}
;
_.numNodes = 0;
_.numPosts = 0;
var Lcom_lushprojects_circuitjs1_client_CompositeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CompositeElm', 65);
function $clinit_ComparatorElm(){
  $clinit_ComparatorElm = emptyMethod;
  modelExternalNodes = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [2, 1, 4]);
}

function $setSize_0(this$static, s){
  this$static.opheight = 8 * s;
  this$static.opwidth = 13 * s;
  this$static.flags = this$static.flags & -3 | (s == 1?2:0);
}

function ComparatorElm(xx, yy){
  $clinit_ComparatorElm();
  CompositeElm_1.call(this, xx, yy, modelString, modelExternalNodes);
  $setSize_0(this, app.gridSize == 8?1:2);
}

defineClass(230, 65, $intern_14, ComparatorElm);
_.getConnection_0 = function getConnection_11(n1, n2){
  return false;
}
;
_.getDumpType_0 = function getDumpType_19(){
  return 401;
}
;
_.getDumpType = function(){
  return this.getDumpType_0();
}
;
_.setPoints = function setPoints_13(){
  var hs, sgn, tris, ww;
  $setPoints(this);
  ww = this.opwidth;
  ww > this.dn / 2 && (ww = round_int(this.dn / 2));
  $calcLeads(this, ww * 2);
  hs = this.opheight * this.dsign;
  this.in1p = $newPointArray(2);
  this.in2p = $newPointArray(2);
  this.textp = $newPointArray(3);
  sgn = (this.flags & 4) != 0?-1:1;
  $interpPoint2(this.point1, this.point2, this.in1p[0], this.in2p[0], 0, hs * sgn);
  $interpPoint2(this.lead1, this.lead2, this.in1p[1], this.in2p[1], 0, hs * sgn);
  $interpPoint2(this.lead1, this.lead2, this.textp[0], this.textp[1], 0.2, hs * sgn);
  $interpPoint_2(this.lead1, this.lead2, this.textp[2], 0.5, 0);
  tris = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, tris[0], tris[1], 0, hs * 2);
  $createPolygon(tris[0], tris[1], this.lead2);
  new Font;
  $setPost(this, 0, this.in1p[0]);
  $setPost(this, 1, this.in2p[0]);
  $setPost(this, 2, this.point2);
}
;
_.opheight = 0;
_.opwidth = 0;
var modelExternalNodes, modelString = 'OpAmpElm 1 2 3\rAnalogSwitchElm 4 5 3\rGroundElm 5';
var Lcom_lushprojects_circuitjs1_client_ComparatorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ComparatorElm', 230);
function $setupPins_3(this$static){
  var bitsY, p;
  this$static.sizeX = 2;
  bitsY = this$static.bitOrder == 2?1:this$static.bits;
  this$static.sizeY = bitsY + 3;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.bits * 2 + 6, 0, 1);
  $makeBitPins(this$static, this$static.bits, 1, 3, 0, 'Q', true, true, true);
  $makeBitPins(this$static, this$static.bits, 1, 2, this$static.bits, 'I', false, false, true);
  p = this$static.bits * 2;
  this$static.clk = p;
  this$static.clr = p + 1;
  this$static.enp = p + 2;
  this$static.rco = p + 3;
  this$static.load_0 = p + 4;
  this$static.ent = p + 5;
  this$static.pins[this$static.clk] = new ChipElm$Pin(this$static, 0, 2, '');
  this$static.pins[this$static.clk].clock = true;
  this$static.pins[this$static.clr] = new ChipElm$Pin(this$static, bitsY + 1, 2, 'CLR');
  this$static.pins[this$static.enp] = new ChipElm$Pin(this$static, bitsY + 2, 2, 'EnP');
  this$static.pins[this$static.rco] = new ChipElm$Pin(this$static, 0, 3, 'RCO');
  this$static.pins[this$static.rco].output = true;
  this$static.pins[this$static.load_0] = new ChipElm$Pin(this$static, bitsY + 1, 3, 'LOAD');
  this$static.pins[this$static.ent] = new ChipElm$Pin(this$static, bitsY + 2, 3, 'EnT');
}

function Counter2Elm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  try {
    this.modulus = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(110, 10, {10:1, 4:1, 110:1, 7:1}, Counter2Elm);
_.dumpXml = function dumpXml_14(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'mo', this.modulus);
}
;
_.execute_0 = function execute_1(){
  var i, lastBit, realmod, value_0;
  if (this.pins[this.clk].value_0 && !this.lastClock) {
    if (this.pins[this.enp].value_0 && this.pins[this.ent].value_0) {
      value_0 = 0;
      lastBit = this.bits - 1;
      for (i = 0; i != this.bits; i++)
        this.pins[lastBit - i].value_0 && (value_0 |= 1 << i);
      ++value_0;
      realmod = this.modulus == 0?1 << this.bits:this.modulus;
      value_0 %= realmod;
      for (i = 0; i != this.bits; i++) {
        this.pins[lastBit - i].output || (console.log('pin ' + (lastBit - i) + ' is not an output!') , undefined);
        this.pins[lastBit - i].value_0 = (value_0 & 1 << i) != 0;
      }
      this.carry = value_0 == realmod - 1;
    }
    if (!this.pins[this.load_0].value_0) {
      for (i = 0; i != this.bits; i++)
        $writeOutput(this, i, this.pins[i + this.bits].value_0);
      value_0 = 0;
      lastBit = this.bits - 1;
      for (i = 0; i != this.bits; i++)
        this.pins[lastBit - i].value_0 && (value_0 |= 1 << i);
      realmod = this.modulus == 0?1 << this.bits:this.modulus;
      this.carry = value_0 == realmod - 1;
    }
  }
  if (!this.pins[this.clr].value_0) {
    for (i = 0; i != this.bits; i++) {
      this.pins[i].output || (console.log('pin ' + i + ' is not an output!') , undefined);
      this.pins[i].value_0 = false;
    }
    this.carry = false;
  }
  this.lastClock = this.pins[this.clk].value_0;
  $writeOutput(this, this.rco, this.carry && this.pins[this.ent].value_0);
}
;
_.getDumpType = function getDumpType_20(){
  return 421;
}
;
_.getPostCount = function getPostCount_16(){
  return this.bits * 2 + 6;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_13(){
  return this.bits + 1;
}
;
_.getXmlDumpType = function getXmlDumpType_6(){
  return 'ctr2';
}
;
_.needsBits = function needsBits_2(){
  return true;
}
;
_.setupPins = function setupPins_7(){
  $setupPins_3(this);
}
;
_.carry = false;
_.clk = 0;
_.clr = 0;
_.enp = 0;
_.ent = 0;
_.load_0 = 0;
_.modulus = 0;
_.rco = 0;
var Lcom_lushprojects_circuitjs1_client_Counter2Elm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Counter2Elm', 110);
function CounterElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.invertreset = true;
  try {
    this.invertreset = ($clinit_Boolean() , $equalsIgnoreCase($nextToken(st)));
    this.modulus = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(70, 10, {10:1, 4:1, 70:1, 7:1}, CounterElm);
_.dumpXml = function dumpXml_15(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_2(elem, 'in', this.invertreset);
  dumpAttr_0(elem, 'mo', this.modulus);
}
;
_.execute_0 = function execute_2(){
  var dir_0, i, lastBit, neg, value_0;
  neg = (this.flags & 8) != 0;
  if (this.pins[0].value_0 != neg && this.lastClock == neg) {
    value_0 = 0;
    dir_0 = 1;
    (this.flags & 4) != 0 && this.pins[this.bits + 2].value_0 && (dir_0 = -1);
    lastBit = 2 + this.bits - 1;
    for (i = 0; i != this.bits; i++)
      this.pins[lastBit - i].value_0 && (value_0 |= 1 << i);
    value_0 += dir_0;
    this.modulus != 0 && (value_0 = (value_0 + this.modulus) % this.modulus);
    for (i = 0; i != this.bits; i++)
      this.pins[lastBit - i].value_0 = (value_0 & 1 << i) != 0;
  }
  if (!this.pins[1].value_0 == this.invertreset) {
    for (i = 0; i != this.bits; i++)
      this.pins[i + 2].value_0 = false;
  }
  this.lastClock = this.pins[0].value_0;
}
;
_.getDumpType = function getDumpType_21(){
  return 164;
}
;
_.getPostCount = function getPostCount_17(){
  return (this.flags & 4) != 0?this.bits + 3:this.bits + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_14(){
  return this.bits;
}
;
_.getXmlDumpType = function getXmlDumpType_7(){
  return 'ctr';
}
;
_.needsBits = function needsBits_3(){
  return true;
}
;
_.setupPins = function setupPins_8(){
  this.sizeX = 2;
  this.sizeY = this.bitOrder == 2?3:this.bits;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, (this.flags & 4) != 0?this.bits + 3:this.bits + 2, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, '');
  this.pins[0].clock = true;
  this.pins[1] = new ChipElm$Pin(this, this.sizeY - 1, 2, 'R');
  $makeBitPins(this, this.bits, 0, 3, 2, 'Q', true, true, true);
  (this.flags & 4) != 0 && (this.pins[this.bits + 2] = new ChipElm$Pin(this, this.sizeY - 2, 2, 'U/D'));
  $allocNodes(this);
}
;
_.invertreset = false;
_.modulus = 0;
var Lcom_lushprojects_circuitjs1_client_CounterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CounterElm', 70);
function CrossSwitchElm(xa, ya, xb, yb, f, st){
  SwitchElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(235, 23, $intern_30, CrossSwitchElm);
_.calculateCurrent = function calculateCurrent_7(){
  var dst, i;
  if (this.resistance > 0)
    for (i = 0; i != 2; i++) {
      dst = this.position == 0?i * 2 + 1:3 - i * 2;
      this.currents_0[i] = (this.volts[i * 2] - this.volts[dst]) / this.resistance;
    }
}
;
_.getConnection = function getConnection_12(n1, n2){
  return this.position == 0?n1 == 0 && n2 == 1 || n1 == 1 && n2 == 0 || n1 == 2 && n2 == 3 || n1 == 3 && n2 == 2:n1 == 0 && n2 == 3 || n1 == 3 && n2 == 0 || n1 == 2 && n2 == 1 || n1 == 1 && n2 == 2;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_7(n){
  if (n == 0 || n == 2)
    return -this.currents_0[n / 2 | 0];
  if (this.position == 0)
    return this.currents_0[n / 2 | 0];
  return this.currents_0[1 - (n / 2 | 0)];
}
;
_.getDumpType = function getDumpType_22(){
  return 430;
}
;
_.getPost = function getPost_6(n){
  if (n == 0 || n == 2)
    return this.polePosts[n / 2 | 0];
  if (n == 1)
    return this.crossPoints[2];
  return this.crossPoints[5];
}
;
_.getPostCount = function getPostCount_18(){
  return 4;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_15(){
  return this.resistance > 0?0:2;
}
;
_.isRemovableWire = function isRemovableWire_3(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent_4(){
  return this.resistance == 0;
}
;
_.setCurrent = function setCurrent_4(vs, c){
  vs == this.voltageSources[0]?(this.currents_0[0] = c):(this.currents_0[1] = c);
}
;
_.setPoints = function setPoints_14(){
  var dp, i, offset;
  $setPoints_3(this);
  $calcLeads(this, 32);
  this.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, 2, 0, 1);
  this.throwPosts = $newPointArray(4);
  this.throwLeads = $newPointArray(8);
  this.poleLeads = $newPointArray(2);
  this.polePosts = $newPointArray(2);
  $newPointArray(2);
  this.crossPoints = $newPointArray(6);
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
  for (i = 0; i != 2; i++) {
    offset = -i * 16 * 3;
    $interpPoint_2(this.point1, this.point2, this.polePosts[i], 0, offset);
    $interpPoint_2(this.lead1, this.lead2, this.poleLeads[i], 0, offset);
    $interpPoint_2(this.point1, this.point2, this.throwPosts[i * 2], 1, offset - 16);
    $interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4], 1, offset - 16);
    $interpPoint_2(this.point1, this.point2, this.throwPosts[i * 2 + 1], 1, offset + 16);
    $interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 1], 1, offset + 16);
    $interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 2], 1, offset + 5.28);
    (this.flags & 2) != 0?$interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 3], 1.2, offset - 5.28):$interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 3], 1, offset - 16);
  }
  dp = 16 / this.dn;
  $interpPoint_2(this.point1, this.point2, this.crossPoints[0], 1 + dp, 16);
  $interpPoint_2(this.point1, this.point2, this.crossPoints[1], 1 + dp * 2, 16);
  $interpPoint_2(this.point1, this.point2, this.crossPoints[2], 1 + dp * 3, 16);
  $interpPoint_2(this.point1, this.point2, this.crossPoints[3], 1 + dp * 2, -16);
  $interpPoint_2(this.point1, this.point2, this.crossPoints[4], 1 + dp, -64);
  $interpPoint_2(this.point1, this.point2, this.crossPoints[5], 1 + dp * 3, -64);
}
;
_.setVoltageSource = function setVoltageSource_8(j, vs){
  this.voltageSources[j] = vs;
  $setNodes(vs, this.nodes[j * 2], this.nodes[j * 2 + 1]);
}
;
_.stamp = function stamp_18(){
  var i;
  if (this.position == 0) {
    for (i = 0; i != 2; i++) {
      this.resistance > 0?$stampResistor(this.nodes[i * 2], this.nodes[i * 2 + 1], this.resistance):$stampVoltageSource_0(this.nodes[i * 2], this.nodes[i * 2 + 1], this.voltageSources[i], 0);
    }
  }
   else {
    for (i = 0; i != 2; i++) {
      this.resistance > 0?$stampResistor(this.nodes[i * 2], this.nodes[3 - i * 2], this.resistance):$stampVoltageSource_0(this.nodes[i * 2], this.nodes[3 - i * 2], this.voltageSources[i], 0);
    }
  }
}
;
_.validate = function validate_7(){
  var dst, fpi, i;
  if (this.resistance > 0)
    return true;
  for (i = 0; i != 2; i++) {
    dst = this.position == 0?i * 2 + 1:3 - i * 2;
    fpi = new FindPathInfo(2, this, this.nodes[i * 2], sim);
    if ($findPath(fpi, this.nodes[dst])) {
      this.resistance = $intern_28;
      return false;
    }
  }
  return true;
}
;
var Lcom_lushprojects_circuitjs1_client_CrossSwitchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CrossSwitchElm', 235);
function $setBroken(this$static, b){
  this$static.broken = b && !(this$static.maxVoltage > 0);
}

function $setPoints_5(this$static){
  var p2;
  $setPoints(this$static);
  $calcLeads(this$static, 26);
  $interpPoint(this$static.lead1, this$static.lead2, 0.25);
  $interpPoint(this$static.lead1, this$static.lead2, 0.6);
  this$static.center = $interpPoint(this$static.lead1, this$static.lead2, 0.5);
  p2 = $interpPoint(this$static.lead1, this$static.lead2, 0.75);
  $calcArrow(this$static.center, p2, 4, 4);
}

function CurrentElm(){
  CircuitElm.call(this, 0, 0);
  this.currentValue = $intern_32;
  this.maxVoltage = 0;
}

function CurrentElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  try {
    this.currentValue = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.maxVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.currentValue == 0 && (this.currentValue = $intern_32);
}

defineClass(50, 4, {4:1, 50:1, 7:1}, CurrentElm, CurrentElm_0);
_.doStep = function doStep_13(){
  var absG, arg, g, i, maxStep, sech2, tanhArg, vMid, vStart, vWidth, vd, vt;
  if (this.broken || !(this.maxVoltage > 0))
    return;
  vd = this.volts[1] - this.volts[0];
  vStart = 0.95 * this.maxVoltage;
  vWidth = this.maxVoltage - vStart;
  vMid = (vStart + this.maxVoltage) / 2;
  vt = $wnd.Math.max(vWidth / 5, $intern_28);
  if (this.lastVoltDiff < vStart && vd > vStart) {
    vd = vStart;
    sim.converged = false;
  }
   else if (this.lastVoltDiff > this.maxVoltage && vd < this.maxVoltage) {
    vd = this.maxVoltage;
    sim.converged = false;
  }
   else if (this.lastVoltDiff >= vStart && this.lastVoltDiff <= this.maxVoltage) {
    maxStep = $wnd.Math.max(vWidth / 4, $intern_32);
    if (vd > this.lastVoltDiff + maxStep) {
      vd = this.lastVoltDiff + maxStep;
      sim.converged = false;
    }
     else if (vd < this.lastVoltDiff - maxStep) {
      vd = this.lastVoltDiff - maxStep;
      sim.converged = false;
    }
  }
  this.lastVoltDiff = vd;
  arg = (vd - vMid) / vt;
  tanhArg = tanh(arg);
  i = this.currentValue * 0.5 * (1 - tanhArg);
  sech2 = 1 - tanhArg * tanhArg;
  g = -this.currentValue * 0.5 * sech2 / vt * vd;
  absG = $wnd.Math.abs(g) + $intern_34;
  $stampResistor(this.nodes[0], this.nodes[1], 1 / absG);
  $stampCurrentSource(this.nodes[0], this.nodes[1], i - g * vd);
  this.current_1 = i;
}
;
_.dumpXml = function dumpXml_16(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'cu', this.currentValue);
  this.maxVoltage > 0 && dumpAttr(elem, 'mv', this.maxVoltage);
}
;
_.getDumpType = function getDumpType_23(){
  return 105;
}
;
_.getPower = function getPower_4(){
  return -(this.volts[1] - this.volts[0]) * this.current_1;
}
;
_.getVoltageDiff = function getVoltageDiff_5(){
  return this.volts[1] - this.volts[0];
}
;
_.nonLinear_0 = function nonLinear_4(){
  return this.maxVoltage > 0;
}
;
_.reset_0 = function reset_9(){
  $reset(this);
  this.lastVoltDiff = 0;
}
;
_.setPoints = function setPoints_15(){
  $setPoints_5(this);
}
;
_.stamp = function stamp_19(){
  if (this.broken) {
    $stampResistor(this.nodes[0], this.nodes[1], $intern_31);
    this.current_1 = 0;
  }
   else if (this.maxVoltage > 0)
  ;
  else {
    $stampCurrentSource(this.nodes[0], this.nodes[1], this.currentValue);
    this.current_1 = this.currentValue;
  }
}
;
_.validate = function validate_8(){
  var fpi;
  fpi = new FindPathInfo(1, this, this.nodes[1], sim);
  $setBroken(this, !$findPath(fpi, this.nodes[0]));
  return true;
}
;
_.broken = false;
_.currentValue = 0;
_.lastVoltDiff = 0;
_.maxVoltage = 0;
var Lcom_lushprojects_circuitjs1_client_CurrentElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CurrentElm', 50);
function $allocPins(this$static, n){
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, n, 0, 1);
}

function $setPin(this$static, n, p, s, t){
  this$static.pins[n] = new ChipElm$Pin(this$static, p, s, t);
  $fixName(this$static.pins[n]);
}

function CustomCompositeChipElm(xx, yy){
  $clinit_ChipElm();
  ChipElm.call(this, xx, yy);
  $setSize(this, 2);
}

defineClass(251, 10, $intern_18, CustomCompositeChipElm);
_.getPostCount = function getPostCount_19(){
  return this.pins == null?1:this.pins.length;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_16(){
  return 0;
}
;
_.needsBits = function needsBits_4(){
  return false;
}
;
_.setupPins = function setupPins_9(){
}
;
var Lcom_lushprojects_circuitjs1_client_CustomCompositeChipElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CustomCompositeChipElm', 251);
function $dumpXmlModel(this$static, doc){
  var i;
  if (this$static.compElmList) {
    for (i = 0; i < this$static.compElmList.arrayList.array.length; i++)
      castTo($get_2(this$static.compElmList, i), 4).dumpXmlModel(doc);
  }
  this$static.model.builtin || this$static.model.dumped || $dumpXml_3(this$static.model, doc);
}

function $propagateHighVoltage(this$static){
  var ce, i;
  if (this$static.highVoltage == 0)
    return;
  for (i = 0; i != this$static.compElmList.arrayList.array.length; i++) {
    ce = castTo($get_2(this$static.compElmList, i), 4);
    ce.setHighVoltage(this$static.highVoltage);
    instanceOf(ce, 155) && $propagateHighVoltage(castTo(ce, 155));
  }
}

function $setPoints_6(this$static){
  var i, pin;
  this$static.chip = new CustomCompositeChipElm(this$static.x_0, this$static.y_0);
  this$static.chip.x2 = this$static.x2;
  this$static.chip.y2 = this$static.y2;
  this$static.chip.flags = this$static.flags & 7168;
  $setSize(this$static.chip, (this$static.flags & 2) != 0?1:2);
  this$static.chip.sizeX = this$static.model.sizeX;
  this$static.chip.sizeY = this$static.model.sizeY;
  $allocPins(this$static.chip, this$static.postCount);
  for (i = 0; i != this$static.postCount; i++) {
    pin = castTo($get_2(this$static.model.extList, i), 73);
    $setPin(this$static.chip, i, pin.pos, pin.side, pin.name_0);
    this$static.chip.pins[i].busWidth = pin.busWidth;
    this$static.chip.pins[i].busZ = pin.busZ;
  }
  $setPoints_0(this$static.chip);
  this$static.boundingBox = this$static.chip.boundingBox;
  for (i = 0; i != this$static.postCount; i++)
    $setPost(this$static, i, $getPost_0(this$static.chip, i));
}

function $updateModels(this$static){
  var externalNodes, i;
  if (!!this$static.model && $equals_0(this$static.model.name_0, this$static.modelName))
    return;
  this$static.model = getModelWithName(this$static.modelName);
  if (!this$static.model)
    return;
  this$static.postCount = this$static.model.extList.arrayList.array.length;
  externalNodes = initUnidimensionalArray(I_classLit, $intern_16, 5, this$static.postCount, 15, 1);
  for (i = 0; i != this$static.postCount; i++)
    externalNodes[i] = castTo($get_2(this$static.model.extList, i), 73).node;
  $loadCompositeXml(this$static, $getElmEntries(this$static.model), externalNodes);
  $propagateHighVoltage(this$static);
  $allocNodes(this$static);
  $setPoints_6(this$static);
}

function CustomCompositeElm(name_0){
  CircuitElm.call(this, 0, 0);
  $$init(this);
  this.modelName = name_0;
  this.flags |= 1;
  app.gridSize == 8 && (this.flags |= 2);
  this.model = null;
  $updateModels(this);
}

defineClass(155, 65, {4:1, 155:1, 7:1}, CustomCompositeElm);
_.dumpXml = function dumpXml_17(doc, elem){
  $dumpXmlModel(this, doc);
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_1(elem, 'mo', this.modelName);
  this.highVoltage != 0 && dumpAttr(elem, 'hv', this.highVoltage);
}
;
_.dumpXmlModel = function dumpXmlModel_0(doc){
  $dumpXmlModel(this, doc);
}
;
_.getDumpType = function getDumpType_24(){
  return 410;
}
;
_.getPostCount = function getPostCount_20(){
  return this.postCount;
}
;
_.getPostWidth = function getPostWidth_2(n){
  return this.chip?$getPostWidth(this.chip, n):1;
}
;
_.getXmlDumpType = function getXmlDumpType_8(){
  return 'cc';
}
;
_.setHighVoltage = function setHighVoltage_2(hv){
  this.highVoltage = hv;
}
;
_.setPoints = function setPoints_16(){
  $setPoints_6(this);
}
;
_.highVoltage = 0;
_.postCount = 0;
var Lcom_lushprojects_circuitjs1_client_CustomCompositeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CustomCompositeElm', 155);
function $buildXmlElement(this$static, doc, elem){
  var bcs, children, ent, ext, i, i0, imported, node;
  dumpAttr_1(elem, 'nm', this$static.name_0);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr_0(elem, 'sx', this$static.sizeX);
  dumpAttr_0(elem, 'sy', this$static.sizeY);
  bcs = $busNodesConsecutive(this$static);
  bcs && (checkAttr(elem, 'bcs') , $setAttribute(elem, 'bcs', '1'));
  for (i0 = 0; i0 != this$static.extList.arrayList.array.length; i0++) {
    ent = castTo($get_2(this$static.extList, i0), 73);
    if (bcs && ent.busZ > 0)
      continue;
    ext = $createElement(doc, 'ext');
    dumpAttr_1(ext, 'nm', ent.name_0);
    dumpAttr_0(ext, 'nd', ent.node);
    dumpAttr_0(ext, 'ps', ent.pos);
    dumpAttr_0(ext, 'sd', ent.side);
    if (ent.busWidth > 1) {
      dumpAttr_0(ext, 'bw', ent.busWidth);
      bcs || dumpAttr_0(ext, 'bz', ent.busZ);
    }
    $appendChild(elem, ext);
  }
  children = new NodeListImpl(getChildNodes(castTo(build(getDocumentElement(this$static.elmDoc.jsObject)), 55).jsObject));
  for (i = 0; i < getLength(children.jsObject); i++) {
    node = build(item_1(children.jsObject, i));
    if (getNodeType(node.jsObject) != 1)
      continue;
    imported = castTo($importNode(doc, node), 55);
    $appendChild(elem, imported);
  }
}

function $busNodesConsecutive(this$static){
  var ent, i;
  for (i = 0; i < this$static.extList.arrayList.array.length; i++) {
    ent = castTo($get_2(this$static.extList, i), 73);
    if (ent.busZ > 0 && ent.node != castTo($get_2(this$static.extList, i - 1), 73).node + 1)
      return false;
  }
  return true;
}

function $convertOldFormatToXml(this$static, nodeList, elmDump){
  var ce, ceFlags, ceType, child, dumpedCe, elmSt, line, modelLinet, nn, root, stCe, stModel;
  this$static.elmDoc = ($clinit_XMLParser() , castTo(build(document.implementation.createDocument('', '', null)), 283));
  root = $createElement(this$static.elmDoc, 'elms');
  $appendChild(this$static.elmDoc, root);
  modelLinet = new StringTokenizer_0(nodeList, '\r');
  elmSt = new StringTokenizer_0(elmDump, ' ');
  while ($hasMoreTokens(modelLinet)) {
    line = $nextToken(modelLinet);
    stModel = new StringTokenizer_0(line, ' +\t\n\r\f');
    ceType = $nextToken(stModel);
    nn = '';
    while ($hasMoreTokens(stModel)) {
      nn.length > 0 && (nn += ' ');
      nn += $nextToken(stModel);
    }
    ce = constructElement(ceType);
    if ($hasMoreTokens(elmSt)) {
      dumpedCe = unescape_0($nextToken(elmSt));
      stCe = new StringTokenizer_0(dumpedCe, ' ');
      ceFlags = __parseAndValidateInt($nextToken(stCe), 10);
      ce = createCe(ce.getDumpType(), ceFlags, stCe);
    }
    instanceOf(ce, 43) && (castTo(ce, 43).flags |= 1);
    child = $createElement(this$static.elmDoc, ce.getXmlDumpType());
    dumpAttr_1(child, 'nn', nn);
    ce.dumpXml(this$static.elmDoc, child);
    $removeAttribute(child);
    $appendChild(root, child);
  }
}

function $dumpXml_3(this$static, doc){
  var elem;
  if (this$static.internal)
    return;
  this$static.dumped = true;
  elem = $createElement(doc, 'ccm');
  $buildXmlElement(this$static, doc, elem);
  $appendChild(castTo(build(getDocumentElement(doc.jsObject)), 55), elem);
}

function $getElmEntries(this$static){
  var children, entries, i, node;
  entries = new Vector;
  children = new NodeListImpl(getChildNodes(castTo(build(getDocumentElement(this$static.elmDoc.jsObject)), 55).jsObject));
  for (i = 0; i < getLength(children.jsObject); i++) {
    node = build(item_1(children.jsObject, i));
    getNodeType(node.jsObject) == 1 && $add_2(entries, castTo(node, 55));
  }
  return entries;
}

function $undump(this$static, st){
  var elmDump, extCount, i, n, nodeList, p, s, sd;
  this$static.flags = __parseAndValidateInt($nextToken(st), 10);
  this$static.sizeX = __parseAndValidateInt($nextToken(st), 10);
  this$static.sizeY = __parseAndValidateInt($nextToken(st), 10);
  extCount = __parseAndValidateInt($nextToken(st), 10);
  this$static.extList = new Vector;
  for (i = 0; i != extCount; i++) {
    s = unescape_0($nextToken(st));
    n = __parseAndValidateInt($nextToken(st), 10);
    p = __parseAndValidateInt($nextToken(st), 10);
    sd = __parseAndValidateInt($nextToken(st), 10);
    $add_2(this$static.extList, new ExtListEntry_0(s, n, p, sd));
  }
  nodeList = unescape_0($nextToken(st));
  elmDump = unescape_0($nextToken(st));
  $convertOldFormatToXml(this$static, nodeList, elmDump);
}

function CustomCompositeModel(){
}

function getModelWithName(name_0){
  var lm, extList, d, lm_0;
  !globalModelMap && (globalModelMap = new HashMap , localModelMap = new HashMap , extList = new Vector , $add_2(extList, new ExtListEntry) , d = (lm_0 = new CustomCompositeModel , lm_0.name_0 = 'default' , lm_0.extList = extList , $convertOldFormatToXml(lm_0, 'GroundElm 1', '0 0') , $putStringValue(localModelMap, 'default', lm_0) , ++sequenceNumber , lm_0) , d.sizeX = d.sizeY = 1 , d.builtin = true , $removeStringValue(localModelMap, d.name_0) , $putStringValue(globalModelMap, d.name_0, d) , sequenceNumber = 1 , loadInternalModels() , undefined);
  lm = castTo($getStringValue(localModelMap, name_0), 113);
  if (lm) {
    return lm;
  }
  lm = castTo($getStringValue(globalModelMap, name_0), 113);
  return lm;
}

function loadInternalModels(){
  var i, model, models, st;
  models = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_36, 2, 6, ['. ~LM317-v2 0 2 2 3 adj 2 1 1 in 1 0 2 out 3 0 3 JfetElm\\s3\\s4\\s1\\s\\rResistorElm\\s5\\s39\\rCapacitorElm\\s39\\s6\\rCapacitorElm\\s39\\s5\\rTransistorElm\\s39\\s5\\s6\\s\\rResistorElm\\s7\\s40\\rCapacitorElm\\s40\\s8\\rCapacitorElm\\s40\\s5\\rTransistorElm\\s40\\s5\\s8\\s\\rResistorElm\\s5\\s41\\rCapacitorElm\\s41\\s9\\rCapacitorElm\\s41\\s7\\rTransistorElm\\s41\\s7\\s9\\s\\rResistorElm\\s7\\s42\\rCapacitorElm\\s42\\s3\\rCapacitorElm\\s42\\s10\\rTransistorElm\\s42\\s10\\s3\\s\\rResistorElm\\s10\\s43\\rCapacitorElm\\s43\\s11\\rCapacitorElm\\s43\\s3\\rTransistorElm\\s43\\s3\\s11\\s\\rResistorElm\\s10\\s44\\rCapacitorElm\\s44\\s13\\rCapacitorElm\\s44\\s12\\rTransistorElm\\s44\\s12\\s13\\s\\rResistorElm\\s5\\s45\\rCapacitorElm\\s45\\s14\\rCapacitorElm\\s45\\s11\\rTransistorElm\\s45\\s11\\s14\\s\\rResistorElm\\s12\\s46\\rCapacitorElm\\s46\\s11\\rCapacitorElm\\s46\\s15\\rTransistorElm\\s46\\s15\\s11\\s\\rResistorElm\\s5\\s47\\rCapacitorElm\\s47\\s17\\rCapacitorElm\\s47\\s16\\rTransistorElm\\s47\\s16\\s17\\s\\rResistorElm\\s15\\s48\\rCapacitorElm\\s48\\s18\\rCapacitorElm\\s48\\s16\\rTransistorElm\\s48\\s16\\s18\\s\\rResistorElm\\s19\\s49\\rCapacitorElm\\s49\\s16\\rCapacitorElm\\s49\\s3\\rTransistorElm\\s49\\s3\\s16\\s\\rResistorElm\\s20\\s50\\rCapacitorElm\\s50\\s19\\rCapacitorElm\\s50\\s1\\rTransistorElm\\s50\\s1\\s19\\s\\rResistorElm\\s5\\s51\\rCapacitorElm\\s51\\s21\\rCapacitorElm\\s51\\s20\\rTransistorElm\\s51\\s20\\s21\\s\\rResistorElm\\s22\\s52\\rCapacitorElm\\s52\\s20\\rCapacitorElm\\s52\\s3\\rTransistorElm\\s52\\s3\\s20\\s\\rResistorElm\\s23\\s53\\rCapacitorElm\\s53\\s16\\rCapacitorElm\\s53\\s22\\rTransistorElm\\s53\\s22\\s16\\s\\rResistorElm\\s3\\s54\\rCapacitorElm\\s54\\s24\\rCapacitorElm\\s54\\s22\\rTransistorElm\\s54\\s22\\s24\\s\\rResistorElm\\s23\\s55\\rCapacitorElm\\s55\\s16\\rCapacitorElm\\s55\\s23\\rTransistorElm\\s55\\s23\\s16\\s\\rResistorElm\\s3\\s56\\rCapacitorElm\\s56\\s25\\rCapacitorElm\\s56\\s23\\rTransistorElm\\s56\\s23\\s25\\s\\rResistorElm\\s26\\s57\\rCapacitorElm\\s57\\s16\\rCapacitorElm\\s57\\s3\\rTransistorElm\\s57\\s3\\s16\\s\\rResistorElm\\s27\\s58\\rCapacitorElm\\s58\\s3\\rCapacitorElm\\s58\\s26\\rTransistorElm\\s58\\s26\\s3\\s\\rResistorElm\\s28\\s59\\rCapacitorElm\\s59\\s1\\rCapacitorElm\\s59\\s28\\rTransistorElm\\s59\\s28\\s1\\s\\rResistorElm\\s28\\s60\\rCapacitorElm\\s60\\s1\\rCapacitorElm\\s60\\s16\\rTransistorElm\\s60\\s16\\s1\\s\\rResistorElm\\s16\\s61\\rCapacitorElm\\s61\\s29\\rCapacitorElm\\s61\\s28\\rTransistorElm\\s61\\s28\\s29\\s\\rResistorElm\\s31\\s62\\rCapacitorElm\\s62\\s32\\rCapacitorElm\\s62\\s30\\rTransistorElm\\s62\\s30\\s32\\s\\rResistorElm\\s31\\s63\\rCapacitorElm\\s63\\s33\\rCapacitorElm\\s63\\s30\\rTransistorElm\\s63\\s30\\s33\\s\\rResistorElm\\s34\\s64\\rCapacitorElm\\s64\\s35\\rCapacitorElm\\s64\\s1\\rTransistorElm\\s64\\s1\\s35\\s\\rResistorElm\\s35\\s65\\rCapacitorElm\\s65\\s36\\rCapacitorElm\\s65\\s1\\rTransistorElm\\s65\\s1\\s36\\s\\rDiodeElm\\s3\\s4\\rDiodeElm\\s37\\s1\\rDiodeElm\\s32\\s38\\rResistorElm\\s1\\s6\\rResistorElm\\s1\\s9\\rResistorElm\\s1\\s14\\rResistorElm\\s1\\s17\\rResistorElm\\s1\\s21\\rResistorElm\\s4\\s7\\rResistorElm\\s7\\s10\\rResistorElm\\s11\\s12\\rResistorElm\\s8\\s3\\rResistorElm\\s13\\s3\\rResistorElm\\s15\\s3\\rResistorElm\\s18\\s3\\rResistorElm\\s19\\s3\\rResistorElm\\s2\\s24\\rResistorElm\\s24\\s25\\rResistorElm\\s16\\s26\\rResistorElm\\s16\\s31\\rResistorElm\\s29\\s35\\rResistorElm\\s16\\s34\\rResistorElm\\s27\\s30\\rResistorElm\\s30\\s31\\rResistorElm\\s3\\s35\\rResistorElm\\s37\\s38\\rResistorElm\\s33\\s32\\rResistorElm\\s33\\s36\\rResistorElm\\s36\\s3\\rCapacitorElm\\s22\\s3\\rCapacitorElm\\s22\\s2\\rCapacitorElm\\s26\\s27\\rCapacitorElm\\s5\\s3\\rCapacitorElm\\s28\\s3\\rCapacitorElm\\s23\\s3\\r 0\\\\s-7\\\\s0.0001\\s0\\\\s200\\s2\\\\s1.5000000000000002e-13\\\\s0\\\\s0\\s2\\\\s1e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.1\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s200\\s2\\\\s1.5000000000000002e-13\\\\s0\\\\s0\\s2\\\\s1e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.1\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s50\\s2\\\\s4e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A2\\s0\\\\s100\\s2\\\\s3.0000000000000003e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A0.2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s10\\s2\\\\s3e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A2\\s0\\\\s10\\s2\\\\s3e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s40\\\\s~lm317-qpl-A2\\s0\\\\s50\\s2\\\\s4e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s500\\s2\\\\s4e-13\\\\s0\\\\s0\\s2\\\\s2e-13\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A0.2\\s0\\\\s20\\s2\\\\s1e-11\\\\s0\\\\s0\\s2\\\\s5e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A5\\s0\\\\s2\\s2\\\\s1e-10\\\\s0\\\\s0\\s2\\\\s5e-11\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s80\\\\s~lm317-qnl-A50\\s2\\\\s~lm317-dz\\s2\\\\s~lm317-dz\\s2\\\\s~lm317-dz\\s0\\\\s310\\s0\\\\s310\\s0\\\\s190\\s0\\\\s82\\s0\\\\s5600\\s0\\\\s100000\\s0\\\\s130\\s0\\\\s12400\\s0\\\\s180\\s0\\\\s4100\\s0\\\\s5800\\s0\\\\s72\\s0\\\\s5100\\s0\\\\s12000\\s0\\\\s2400\\s0\\\\s6700\\s0\\\\s12000\\s0\\\\s130\\s0\\\\s370\\s0\\\\s13000\\s0\\\\s400\\s0\\\\s160\\s0\\\\s18000\\s0\\\\s160\\s0\\\\s3\\s0\\\\s0.1\\s2\\\\s3e-11\\\\s0\\\\s0\\s2\\\\s3e-11\\\\s0\\\\s0\\s2\\\\s5e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s1e-12\\\\s0\\\\s0', '. ~TL431 0 1 3 3 A 2 0 1 C 1 0 0 ref 3 1 2 ResistorElm\\s3\\s18\\rCapacitorElm\\s18\\s4\\rCapacitorElm\\s18\\s1\\rTransistorElm\\s18\\s1\\s4\\s\\rResistorElm\\s4\\s5\\rResistorElm\\s5\\s6\\rResistorElm\\s5\\s7\\rResistorElm\\s6\\s19\\rCapacitorElm\\s19\\s2\\rCapacitorElm\\s19\\s6\\rTransistorElm\\s19\\s6\\s2\\s\\rResistorElm\\s6\\s20\\rCapacitorElm\\s20\\s8\\rCapacitorElm\\s20\\s7\\rTransistorElm\\s20\\s7\\s8\\s\\rResistorElm\\s8\\s2\\rResistorElm\\s4\\s21\\rCapacitorElm\\s21\\s10\\rCapacitorElm\\s21\\s9\\rTransistorElm\\s21\\s9\\s10\\s\\rResistorElm\\s10\\s11\\rResistorElm\\s7\\s22\\rCapacitorElm\\s22\\s2\\rCapacitorElm\\s22\\s11\\rTransistorElm\\s22\\s11\\s2\\s\\rResistorElm\\s13\\s23\\rCapacitorElm\\s23\\s2\\rCapacitorElm\\s23\\s12\\rTransistorElm\\s23\\s12\\s2\\s\\rResistorElm\\s9\\s24\\rCapacitorElm\\s24\\s14\\rCapacitorElm\\s24\\s9\\rTransistorElm\\s24\\s9\\s14\\s\\rResistorElm\\s9\\s25\\rCapacitorElm\\s25\\s15\\rCapacitorElm\\s25\\s12\\rTransistorElm\\s25\\s12\\s15\\s\\rResistorElm\\s1\\s14\\rResistorElm\\s1\\s15\\rResistorElm\\s12\\s26\\rCapacitorElm\\s26\\s16\\rCapacitorElm\\s26\\s1\\rTransistorElm\\s26\\s1\\s16\\s\\rResistorElm\\s17\\s16\\rResistorElm\\s17\\s27\\rCapacitorElm\\s27\\s2\\rCapacitorElm\\s27\\s1\\rTransistorElm\\s27\\s1\\s2\\s\\rResistorElm\\s17\\s2\\rResistorElm\\s12\\s28\\rCapacitorElm\\s28\\s3\\rCapacitorElm\\s28\\s12\\rTransistorElm\\s28\\s12\\s3\\s\\rDiodeElm\\s2\\s12\\rResistorElm\\s13\\s6\\rDiodeElm\\s2\\s1\\rCapacitorElm\\s1\\s12\\rCapacitorElm\\s7\\s11\\r 0\\\\s40\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed\\s0\\\\s3280\\s0\\\\s2400\\s0\\\\s7200\\s0\\\\s33.333333333333336\\s2\\\\s1.2e-12\\\\s0\\\\s0\\s2\\\\s2.4e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed-A1.2\\s0\\\\s18.18181818181818\\s2\\\\s2.2000000000000003e-12\\\\s0\\\\s0\\s2\\\\s4.400000000000001e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed-A2.2\\s0\\\\s800\\s0\\\\s40\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed\\s0\\\\s4000\\s0\\\\s40\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed\\s0\\\\s80\\s2\\\\s5e-13\\\\s0\\\\s0\\s2\\\\s1e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed-A0.5\\s0\\\\s80\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s3e-12\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s60\\\\s~tl431ed-qp_ed\\s0\\\\s80\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s3e-12\\\\s0\\\\s0\\s0\\\\s-1\\\\s0\\\\s0\\\\s60\\\\s~tl431ed-qp_ed\\s0\\\\s800\\s0\\\\s800\\s0\\\\s40\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed\\s0\\\\s150\\s0\\\\s8\\s2\\\\s5e-12\\\\s0\\\\s0\\s2\\\\s1e-11\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed-A5\\s0\\\\s10000\\s0\\\\s40\\s2\\\\s1e-12\\\\s0\\\\s0\\s2\\\\s2e-12\\\\s0\\\\s0\\s0\\\\s1\\\\s0\\\\s0\\\\s140\\\\s~tl431ed-qn_ed\\s2\\\\s~tl431ed-d_ed\\s0\\\\s1000\\s2\\\\s~tl431ed-d_ed\\s2\\\\s1e-11\\\\s0\\\\s0\\s2\\\\s2e-11\\\\s0\\\\s0']);
  for (i = 0; i != models.length; i++) {
    st = new StringTokenizer_0(models[i], ' ');
    $nextToken(st);
    model = undumpModel(st);
    model.internal = model.builtin = true;
    $removeStringValue(localModelMap, model.name_0);
    $putStringValue(globalModelMap, model.name_0, model);
  }
}

function undumpModel(st){
  var model, name_0;
  name_0 = unescape_0($nextToken(st));
  model = getModelWithName(name_0);
  if (!model) {
    model = new CustomCompositeModel;
    model.name_0 = name_0;
    $putStringValue(localModelMap, name_0, model);
    ++sequenceNumber;
  }
   else if ($hasStringValue(globalModelMap, name_0) && !$hasStringValue(localModelMap, name_0)) {
    model = new CustomCompositeModel;
    model.name_0 = name_0;
    $putStringValue(localModelMap, name_0, model);
    ++sequenceNumber;
  }
  $undump(model, st);
  return model;
}

defineClass(113, 1, {113:1, 106:1}, CustomCompositeModel);
_.builtin = false;
_.dumped = false;
_.flags = 0;
_.internal = false;
_.sizeX = 0;
_.sizeY = 0;
var globalModelMap, localModelMap, sequenceNumber = 0;
var Lcom_lushprojects_circuitjs1_client_CustomCompositeModel_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CustomCompositeModel', 113);
function $setupPins_4(this$static){
  var i;
  if (this$static.modelName == null) {
    this$static.postCount = this$static.bits;
    $allocNodes(this$static);
    return;
  }
  this$static.model = getModelWithName_0(this$static.modelName);
  this$static.inputCount = this$static.model.inputs.length;
  this$static.outputCount = this$static.model.outputs.length;
  this$static.sizeY = this$static.inputCount > this$static.outputCount?this$static.inputCount:this$static.outputCount;
  this$static.sizeY == 0 && (this$static.sizeY = 1);
  this$static.sizeX = 2;
  this$static.postCount = this$static.inputCount + this$static.outputCount;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.postCount, 0, 1);
  for (i = 0; i != this$static.inputCount; i++) {
    this$static.pins[i] = new ChipElm$Pin(this$static, i, 2, this$static.model.inputs[i]);
    $fixName(this$static.pins[i]);
  }
  for (i = 0; i != this$static.outputCount; i++) {
    this$static.pins[i + this$static.inputCount] = new ChipElm$Pin(this$static, i, 3, this$static.model.outputs[i]);
    this$static.pins[i + this$static.inputCount].output = true;
    $fixName(this$static.pins[i + this$static.inputCount]);
  }
  this$static.lastValues = initUnidimensionalArray(Z_classLit, $intern_22, 5, this$static.postCount, 16, 1);
  this$static.patternValues = initUnidimensionalArray(Z_classLit, $intern_22, 5, 26, 16, 1);
  this$static.highImpedance = initUnidimensionalArray(Z_classLit, $intern_22, 5, this$static.postCount, 16, 1);
}

function CustomLogicElm(){
  $clinit_ChipElm();
  ChipElm.call(this, 0, 0);
  this.modelName = lastModelName;
  $setupPins_4(this);
}

function CustomLogicElm_0(xa, ya, xb, yb, f, st){
  var i;
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.modelName = unescape_0($nextToken(st));
  this.model = getModelWithNameOrCopy(this.modelName, this.model);
  $setupPins_4(this);
  $allocNodes(this);
  $setPoints_0(this);
  for (i = 0; i != this.postCount; i++) {
    if (this.pins[i].output) {
      this.volts[i] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
      this.pins[i].value_0 = this.volts[i] > this.highVoltage / 2;
    }
  }
}

defineClass(184, 10, $intern_18, CustomLogicElm);
_.doStep = function doStep_14(){
  var add_0, i, p;
  add_0 = !!this.model && this.model.triState?this.outputCount:0;
  for (i = 0; i != this.postCount; i++) {
    p = this.pins[i];
    if (p.output) {
      $updateVoltageSource(p.voltSource, p.value_0?this.highVoltage:0);
      !!this.model && this.model.triState && $stampResistor(this.nodes[i + add_0], this.nodes[i], this.highImpedance[i]?$intern_31:$intern_28);
    }
  }
}
;
_.dumpXml = function dumpXml_18(doc, elem){
  this.model.dumped || $dumpXml_4(this.model, doc);
  $dumpXml(this, elem);
  dumpAttr_1(elem, 'mo', this.modelName);
}
;
_.execute_0 = function execute_3(){
  var i, j, j0, rl, rr, x_0;
  for (i = 0; i != this.model.rulesLeft.arrayList.array.length; i++) {
    rl = castToString($get_2(this.model.rulesLeft, i));
    for (j0 = 0; j0 != rl.length; j0++) {
      x_0 = (checkCriticalStringElementIndex(j0, rl.length) , rl.charCodeAt(j0));
      if (x_0 == 48 || x_0 == 49) {
        if (this.pins[j0].value_0 == (x_0 == 49))
          continue;
        break;
      }
      if (x_0 == 63)
        continue;
      if (x_0 == 43) {
        if (this.pins[j0].value_0 && !this.lastValues[j0])
          continue;
        break;
      }
      if (x_0 == 45) {
        if (!this.pins[j0].value_0 && this.lastValues[j0])
          continue;
        break;
      }
      if (x_0 >= 97 && x_0 <= 122) {
        this.patternValues[x_0 - 97] = this.pins[j0].value_0;
        continue;
      }
      if (x_0 >= 65 && x_0 <= 122) {
        if (this.patternValues[x_0 - 65] != this.pins[j0].value_0)
          break;
        continue;
      }
    }
    if (j0 != rl.length)
      continue;
    rr = castToString($get_2(this.model.rulesRight, i));
    for (j0 = 0; j0 != rr.length; j0++) {
      x_0 = (checkCriticalStringElementIndex(j0, rr.length) , rr.charCodeAt(j0));
      this.highImpedance[j0 + this.inputCount] = false;
      x_0 >= 97 && x_0 <= 122?(this.pins[j0 + this.inputCount].value_0 = this.patternValues[x_0 - 97]):x_0 == 95?(this.highImpedance[j0 + this.inputCount] = true):(this.pins[j0 + this.inputCount].value_0 = x_0 == 49);
    }
    break;
  }
  for (j = 0; j != this.postCount; j++)
    this.lastValues[j] = this.pins[j].value_0;
}
;
_.getDumpType = function getDumpType_25(){
  return 208;
}
;
_.getInternalNodeCount = function getInternalNodeCount_4(){
  return !!this.model && this.model.triState?this.outputCount:0;
}
;
_.getPostCount = function getPostCount_21(){
  return this.postCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_17(){
  return this.outputCount;
}
;
_.getXmlDumpType = function getXmlDumpType_9(){
  return 'cl';
}
;
_.nonLinear_0 = function nonLinear_5(){
  return !!this.model && this.model.triState;
}
;
_.setupPins = function setupPins_10(){
  $setupPins_4(this);
}
;
_.stamp = function stamp_20(){
  var add_0, i, p;
  add_0 = !!this.model && this.model.triState?this.outputCount:0;
  for (i = 0; i != this.postCount; i++) {
    p = this.pins[i];
    p.output && $stampVoltageSource(ground, this.nodes[i + add_0], p.voltSource);
  }
}
;
_.inputCount = 0;
_.outputCount = 0;
_.postCount = 0;
var lastModelName = 'default';
var Lcom_lushprojects_circuitjs1_client_CustomLogicElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CustomLogicElm', 184);
function $arrayToList(arr){
  var i, x_0;
  if (arr == null)
    return '';
  if (arr.length == 0)
    return '';
  x_0 = arr[0];
  for (i = 1; i < arr.length; i++)
    x_0 += ',' + arr[i];
  return x_0;
}

function $dumpXml_4(this$static, doc){
  var elem;
  this$static.dumped = true;
  elem = $createElement(doc, 'clm');
  dumpAttr_1(elem, 'nm', this$static.name_0);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr_1(elem, 'in', $arrayToList(this$static.inputs));
  dumpAttr_1(elem, 'o', $arrayToList(this$static.outputs));
  dumpAttr_1(elem, 'if', this$static.infoText);
  $appendChild(elem, $createTextNode(doc, this$static.rules_0));
  $appendChild(castTo(build(getDocumentElement(doc.jsObject)), 55), elem);
}

function $parseRules(this$static){
  var i, j, lines, newRl, rl, rr, s, s0, used, x_0;
  lines = $split(this$static.rules_0, '\n', 0);
  this$static.rulesLeft = new Vector;
  this$static.rulesRight = new Vector;
  this$static.triState = false;
  for (i = 0; i != lines.length; i++) {
    s = $trim(lines[i].toLowerCase());
    if (s.length == 0 || $equals_0(s.substr(0, 1), '#'))
      continue;
    s0 = $split($replaceAll(s, ' ', ''), '=', 0);
    if (s0.length != 2) {
      return;
    }
    if (s0[0].length < this$static.inputs.length) {
      return;
    }
    if (s0[0].length > this$static.inputs.length + this$static.outputs.length) {
      return;
    }
    if (s0[1].length != this$static.outputs.length) {
      return;
    }
    rl = s0[0];
    used = initUnidimensionalArray(Z_classLit, $intern_22, 5, 26, 16, 1);
    newRl = '';
    for (j = 0; j != rl.length; j++) {
      x_0 = (checkCriticalStringElementIndex(j, rl.length) , rl.charCodeAt(j));
      if (x_0 == 63 || x_0 == 43 || x_0 == 45 || x_0 == 48 || x_0 == 49) {
        newRl += String.fromCharCode(x_0);
        continue;
      }
      if (x_0 < 97 || x_0 > 122) {
        return;
      }
      if (used[x_0 - 97]) {
        newRl += String.fromCharCode(x_0 + 65 - 97 & $intern_15);
        continue;
      }
      used[x_0 - 97] = true;
      newRl += String.fromCharCode(x_0);
    }
    rr = s0[1];
    rr.indexOf('_') != -1 && (this$static.triState = true);
    $add_2(this$static.rulesLeft, newRl);
    $add_2(this$static.rulesRight, s0[1]);
  }
}

function CustomLogicModel(){
  this.inputs = $split('A,B', ',', 0);
  this.outputs = $split('C,D', ',', 0);
  this.rulesLeft = new Vector;
  this.rulesRight = new Vector;
  this.rules_0 = '';
}

function CustomLogicModel_0(copy){
  this.flags = copy.flags;
  this.inputs = copy.inputs;
  this.outputs = copy.outputs;
  this.infoText = copy.infoText;
  this.rules_0 = copy.rules_0;
  this.rulesLeft = copy.rulesLeft;
  this.rulesRight = copy.rulesRight;
}

function escape_0(s){
  if (s.length == 0)
    return '\\0';
  return $replace($replace($replace($replace($replace($replace($replace($replace(s, '\\', '\\\\'), '\n', '\\n'), ' ', '\\s'), '+', '\\p'), '=', '\\q'), '#', '\\h'), '&', '\\a'), '\r', '\\r');
}

function getModelWithName_0(name_0){
  var lm;
  !modelMap && (modelMap = new HashMap);
  lm = castTo($getStringValue(modelMap, name_0), 111);
  if (lm)
    return lm;
  lm = new CustomLogicModel;
  lm.name_0 = name_0;
  lm.infoText = $equals_0(name_0, 'default')?'custom logic':name_0;
  $putStringValue(modelMap, name_0, lm);
  return lm;
}

function getModelWithNameOrCopy(name_0, oldmodel){
  var lm;
  !modelMap && (modelMap = new HashMap);
  lm = castTo($getStringValue(modelMap, name_0), 111);
  if (lm)
    return lm;
  lm = new CustomLogicModel_0(oldmodel);
  lm.name_0 = name_0;
  lm.infoText = name_0;
  $putStringValue(modelMap, name_0, lm);
  return lm;
}

function unescape_0(s){
  var c, i;
  if ($equals_0(s, '\\0'))
    return '';
  for (i = 0; i < s.length; i++) {
    checkCriticalStringElementIndex(i, s.length);
    if (s.charCodeAt(i) == 92) {
      c = (checkCriticalStringElementIndex(i + 1, s.length) , s.charCodeAt(i + 1));
      c == 110?(s = s.substr(0, i) + '\n' + s.substr(i + 2)):c == 114?(s = s.substr(0, i) + '\r' + s.substr(i + 2)):c == 115?(s = s.substr(0, i) + ' ' + s.substr(i + 2)):c == 112?(s = s.substr(0, i) + '+' + s.substr(i + 2)):c == 113?(s = s.substr(0, i) + '=' + s.substr(i + 2)):c == 104?(s = s.substr(0, i) + '#' + s.substr(i + 2)):c == 97?(s = s.substr(0, i) + '&' + s.substr(i + 2)):(s = s.substr(0, i) + ('' + s.substr(i + 1)));
    }
  }
  return s;
}

defineClass(111, 1, {111:1, 7:1}, CustomLogicModel, CustomLogicModel_0);
_.dumped = false;
_.flags = 0;
_.triState = false;
var modelMap;
var Lcom_lushprojects_circuitjs1_client_CustomLogicModel_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CustomLogicModel', 111);
function $parseDescription(this$static){
  $parseDescription_0(this$static, this$static.description);
}

function $parseDescription_0(this$static, desc){
  var coilNum, n, nodeNum, s, secondary, st, tok;
  st = new StringTokenizer_1(desc, ',:+', true);
  this$static.coilCount = this$static.nodeCount = 0;
  while ($hasMoreTokens(st)) {
    s = $nextToken(st);
    s == '+' && --this$static.nodeCount;
    if (s == ',' || s == '+' || s == ':')
      continue;
    this$static.nodeCount += 2;
    ++this$static.coilCount;
  }
  if (this$static.coilCount == 0) {
    return false;
  }
  this$static.coilNodes = initUnidimensionalArray(I_classLit, $intern_16, 5, this$static.coilCount, 15, 1);
  this$static.coilInductances = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.coilCount, 15, 1);
  (this$static.coilCurrents == null || this$static.coilCurrents.length != this$static.coilCount) && (this$static.coilCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.coilCount, 15, 1));
  this$static.coilCurCounts = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.coilCount, 15, 1);
  this$static.coilCurSourceValues = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.coilCount, 15, 1);
  this$static.coilPolarities = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.coilCount, 15, 1);
  this$static.nodePoints = $newPointArray(this$static.nodeCount);
  this$static.nodeTaps = $newPointArray(this$static.nodeCount);
  this$static.nodeCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.nodeCount, 15, 1);
  this$static.nodeCurCounts = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.nodeCount, 15, 1);
  st = new StringTokenizer_1(desc, ',:+', true);
  nodeNum = 0;
  coilNum = 0;
  this$static.primaryCoils = 0;
  secondary = false;
  this$static.needDots = false;
  while (true) {
    tok = $nextToken(st);
    try {
      n = __parseAndValidateDouble(tok);
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 13)) {
        return false;
      }
       else 
        throw toJs($e0);
    }
    if (n == 0) {
      return false;
    }
    this$static.coilNodes[coilNum] = nodeNum;
    this$static.coilInductances[coilNum] = n * n * this$static.inductance;
    this$static.coilPolarities[coilNum] = 1;
    if (n < 0) {
      this$static.coilPolarities[coilNum] = -1;
      this$static.needDots = true;
    }
    nodeNum += 2;
    ++coilNum;
    secondary || (this$static.primaryCoils = coilNum);
    if (!$hasMoreTokens(st))
      break;
    tok = $nextToken(st);
    if (tok == ',')
      continue;
    if (tok == '+') {
      --nodeNum;
      continue;
    }
    if (tok == ':') {
      if (secondary) {
        return false;
      }
      secondary = true;
      continue;
    }
    return false;
  }
  $allocNodes(this$static);
  $setPoints_7(this$static);
  this$static.xformMatrix = null;
  return true;
}

function $setPoints_7(this$static){
  var c, cd, ce, dotp, h, i, maxWidth, n, nn, offset, primaryNodes, step;
  $setPoints(this$static);
  this$static.point2.y_0 = this$static.point1.y_0;
  this$static.flip = (this$static.flags & 1) != 0?-1:1;
  primaryNodes = this$static.primaryCoils == this$static.coilCount?this$static.nodeCount:this$static.coilNodes[this$static.primaryCoils];
  this$static.dn = $wnd.Math.abs(this$static.point1.x_0 - this$static.point2.x_0);
  ce = 0.5 - 12 / this$static.dn;
  cd = 0.5 - 2 / this$static.dn;
  maxWidth = 0;
  for (step = 0; step != 2; step++) {
    c = 0;
    offset = 0;
    for (i = 0; i != this$static.nodeCount; i++) {
      i == primaryNodes && (offset = 0);
      if (step == 1) {
        (i == primaryNodes - 1 || i == this$static.nodeCount - 1) && (offset = maxWidth);
        $interpPoint_2(this$static.point1, this$static.point2, this$static.nodePoints[i], i < primaryNodes?0:1, -offset * this$static.flip);
        $interpPoint_2(this$static.point1, this$static.point2, this$static.nodeTaps[i], i < primaryNodes?ce:1 - ce, -offset * this$static.flip);
      }
      maxWidth = $wnd.Math.max(maxWidth, offset);
      nn = c < this$static.coilCount?this$static.coilNodes[c]:-1;
      if (nn == i) {
        ++c;
        offset += this$static.width_0;
      }
       else {
        offset += 16;
      }
    }
  }
  this$static.ptCore = $newPointArray(4);
  for (i = 0; i != 4; i += 2) {
    h = i == 2?-maxWidth * this$static.flip:0;
    $interpPoint_2(this$static.point1, this$static.point2, this$static.ptCore[i], cd, h);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.ptCore[i + 1], 1 - cd, h);
  }
  if (this$static.needDots) {
    this$static.dots = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this$static.coilCount, 0, 1);
    dotp = $wnd.Math.abs(7 / this$static.width_0);
    for (i = 0; i != this$static.coilCount; i++) {
      n = this$static.coilNodes[i];
      this$static.dots[i] = $interpPoint_0(this$static.nodeTaps[n], this$static.nodeTaps[n + 1], this$static.coilPolarities[i] > 0?dotp:1 - dotp, i < this$static.primaryCoils?-7:7);
    }
  }
   else 
    this$static.dots = null;
}

function CustomTransformerElm(xa, ya, xb, yb, f, st){
  var i, str;
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.width_0 = 32;
  this.inductance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.couplingCoef = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  str = $nextToken(st);
  this.description = unescape_0(str);
  this.coilCount = (new Integer_0($nextToken(st))).value_0;
  this.coilCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, this.coilCount, 15, 1);
  for (i = 0; i != this.coilCount; i++)
    this.coilCurrents[i] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  $parseDescription_0(this, this.description);
}

defineClass(75, 4, {4:1, 75:1, 7:1}, CustomTransformerElm);
_.calculateCurrent = function calculateCurrent_8(){
  var i, j, n, ni, val, voltdiff;
  for (i = 0; i != this.nodeCount; i++)
    this.nodeCurrents[i] = 0;
  for (i = 0; i != this.coilCount; i++) {
    val = this.coilCurSourceValues[i];
    if (this.xformMatrix != null) {
      for (j = 0; j != this.coilCount; j++) {
        n = this.coilNodes[j];
        voltdiff = this.volts[n] - this.volts[n + 1];
        val += voltdiff * this.xformMatrix[i][j];
      }
    }
    this.coilCurrents[i] = val;
    ni = this.coilNodes[i];
    this.nodeCurrents[ni] += val;
    this.nodeCurrents[ni + 1] -= val;
  }
}
;
_.doStep = function doStep_15(){
  var i, n;
  for (i = 0; i != this.coilCount; i++) {
    n = this.coilNodes[i];
    $stampCurrentSource(this.nodes[n], this.nodes[n + 1], this.coilCurSourceValues[i]);
  }
}
;
_.dumpXml = function dumpXml_19(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'in', this.inductance);
  dumpAttr(elem, 'cc', this.couplingCoef);
  dumpAttr_1(elem, 'ds', this.description);
  dumpAttr_0(elem, 'nc', this.coilCount);
}
;
_.getConnection = function getConnection_13(n1, n2){
  var i;
  for (i = 0; i != this.coilCount; i++)
    if ($comparePair(n1, n2, this.coilNodes[i], this.coilNodes[i] + 1))
      return true;
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_8(n){
  return -this.nodeCurrents[n];
}
;
_.getDumpType = function getDumpType_26(){
  return 406;
}
;
_.getMatrixConnection = function getMatrixConnection_4(n1, n2){
  return true;
}
;
_.getPost = function getPost_7(n){
  return this.nodePoints[n];
}
;
_.getPostCount = function getPostCount_22(){
  return this.nodeCount;
}
;
_.reset_0 = function reset_10(){
  var i;
  for (i = 0; i != this.coilCount; i++)
    this.coilCurrents[i] = this.coilCurSourceValues[i] = this.coilCurCounts[i] = 0;
  for (i = 0; i != this.nodeCount; i++)
    this.volts[i] = this.nodeCurrents[i] = this.nodeCurCounts[i] = 0;
}
;
_.setPoints = function setPoints_17(){
  $setPoints_7(this);
}
;
_.stamp = function stamp_21(){
  var i, j, ni, nj, ts;
  this.xformMatrix = initMultidimensionalArray(D_classLit, [$intern_10, $intern_11], [11, 5], 15, [this.coilCount, this.coilCount], 2);
  for (i = 0; i != this.coilCount; i++)
    this.xformMatrix[i][i] = this.coilInductances[i];
  for (i = 0; i != this.coilCount; i++)
    for (j = 0; j != i; j++)
      this.xformMatrix[i][j] = this.xformMatrix[j][i] = this.couplingCoef * $wnd.Math.sqrt(this.coilInductances[i] * this.coilInductances[j]) * this.coilPolarities[i] * this.coilPolarities[j];
  invertMatrix(this.xformMatrix, this.coilCount);
  ts = (this.flags & 2) == 0?sim.timeStep_0 / 2:sim.timeStep_0;
  for (i = 0; i != this.coilCount; i++)
    for (j = 0; j != this.coilCount; j++) {
      this.xformMatrix[i][j] *= ts;
      ni = this.coilNodes[i];
      nj = this.coilNodes[j];
      i == j?$stampConductance(this.nodes[ni], this.nodes[ni + 1], this.xformMatrix[i][i]):$stampVCCurrentSource(this.nodes[ni], this.nodes[ni + 1], this.nodes[nj], this.nodes[nj + 1], this.xformMatrix[i][j]);
    }
  for (i = 0; i != this.nodeCount; i++)
  ;
}
;
_.startIteration = function startIteration_2(){
  var i, j, n, val, voltdiff;
  for (i = 0; i != this.coilCount; i++) {
    val = this.coilCurrents[i];
    if ((this.flags & 2) == 0) {
      for (j = 0; j != this.coilCount; j++) {
        n = this.coilNodes[j];
        voltdiff = this.volts[n] - this.volts[n + 1];
        val += voltdiff * this.xformMatrix[i][j];
      }
    }
    this.coilCurSourceValues[i] = val;
  }
}
;
_.coilCount = 0;
_.couplingCoef = 0;
_.flip = 0;
_.inductance = 0;
_.needDots = false;
_.nodeCount = 0;
_.primaryCoils = 0;
_.width_0 = 0;
var Lcom_lushprojects_circuitjs1_client_CustomTransformerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'CustomTransformerElm', 75);
function DACElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(169, 10, {10:1, 4:1, 169:1, 7:1}, DACElm);
_.doStep = function doStep_16(){
  var i, ival, ivalmax, v;
  ival = 0;
  for (i = 0; i != this.bits; i++)
    this.volts[i] > this.highVoltage / 2 && (ival |= 1 << i);
  ivalmax = (1 << this.bits) - 1;
  v = ival * this.volts[this.bits + 1] / ivalmax;
  $updateVoltageSource(this.pins[this.bits].voltSource, v);
}
;
_.getDumpType = function getDumpType_27(){
  return 166;
}
;
_.getPostCount = function getPostCount_23(){
  return this.bits + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_18(){
  return 1;
}
;
_.needsBits = function needsBits_5(){
  return true;
}
;
_.setupPins = function setupPins_11(){
  var bitsY;
  this.sizeX = 2;
  bitsY = this.bitOrder == 2?1:this.bits > 2?this.bits:2;
  this.sizeY = bitsY > 2?bitsY:2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this.bits + 2, 0, 1);
  $makeBitPins(this, this.bits, 0, 2, 0, 'D', false, false, false);
  this.pins[this.bits] = new ChipElm$Pin(this, 0, 3, 'O');
  this.pins[this.bits].output = true;
  this.pins[this.bits + 1] = new ChipElm$Pin(this, this.sizeY - 1, 3, 'V+');
  $allocNodes(this);
}
;
var Lcom_lushprojects_circuitjs1_client_DACElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DACElm', 169);
function DCMotorElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.voltSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, 2, 0, 1);
  this.angle = $intern_26;
  this.speed = 0;
  this.inductance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.resistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.K = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.Kb = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.J = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.b = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.gearRatio = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.tau = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.ind = new Inductor(sim);
  this.indInertia = new Inductor(sim);
  $setup_1(this.ind, this.inductance, 0, 2);
  $setup_1(this.indInertia, this.J, 0, 2);
}

defineClass(64, 4, {4:1, 64:1, 7:1}, DCMotorElm);
_.calculateCurrent = function calculateCurrent_9(){
  this.coilCurrent = $calculateCurrent_1(this.ind, this.volts[0] - this.volts[2]);
  this.inertiaCurrent = $calculateCurrent_1(this.indInertia, this.volts[4] - this.volts[5]);
  this.speed = this.inertiaCurrent;
}
;
_.doStep = function doStep_17(){
  $updateVoltageSource(this.voltSources[1], this.coilCurrent * this.K);
  $updateVoltageSource(this.voltSources[0], this.inertiaCurrent * this.Kb);
  $doStep_1(this.ind);
  $doStep_1(this.indInertia);
}
;
_.dumpXml = function dumpXml_20(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'in', this.inductance);
  dumpAttr(elem, 'rs', this.resistance);
  dumpAttr(elem, 'k', this.K);
  dumpAttr(elem, 'kb', this.Kb);
  dumpAttr(elem, 'j', this.J);
  dumpAttr(elem, 'b', this.b);
  dumpAttr(elem, 'gr', this.gearRatio);
  dumpAttr(elem, 'ta', this.tau);
}
;
_.getDumpType = function getDumpType_28(){
  return 415;
}
;
_.getInternalNodeCount = function getInternalNodeCount_5(){
  return 4;
}
;
_.getPostCount = function getPostCount_24(){
  return 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_19(){
  return 2;
}
;
_.reset_0 = function reset_11(){
  $reset(this);
  $resetTo(this.ind, 0);
  $resetTo(this.indInertia, 0);
  this.coilCurrent = 0;
  this.inertiaCurrent = 0;
}
;
_.setCurrent = function setCurrent_5(vs, c){
  vs == this.voltSources[0] && (this.current_1 = c);
}
;
_.setPoints = function setPoints_18(){
  $setPoints(this);
  $calcLeads(this, 36);
  $interpPoint(this.point1, this.point2, 0.5);
  $allocNodes(this);
}
;
_.setVoltageSource = function setVoltageSource_9(n, v){
  this.voltSources[n] = v;
  n == 0?$setNodes(v, this.nodes[3], this.nodes[1]):$setNodes(v, this.nodes[4], ground);
}
;
_.stamp = function stamp_22(){
  $stamp_3(this.ind, this.nodes[0], this.nodes[2]);
  $stampResistor(this.nodes[2], this.nodes[3], this.resistance);
  $stampVoltageSource(this.nodes[3], this.nodes[1], this.voltSources[0]);
  $stamp_3(this.indInertia, this.nodes[4], this.nodes[5]);
  $stampResistor(this.nodes[5], ground, this.b);
  $stampVoltageSource(this.nodes[4], ground, this.voltSources[1]);
}
;
_.startIteration = function startIteration_3(){
  $startIteration_0(this.ind, this.volts[0] - this.volts[2]);
  $startIteration_0(this.indInertia, this.volts[4] - this.volts[5]);
  this.angle = this.angle + this.speed * sim.timeStep_0;
}
;
_.J = 0;
_.K = 0;
_.Kb = 0;
_.angle = 0;
_.b = 0;
_.coilCurrent = 0;
_.gearRatio = 0;
_.inductance = 0;
_.inertiaCurrent = 0;
_.resistance = 0;
_.speed = 0;
_.tau = 0;
var Lcom_lushprojects_circuitjs1_client_DCMotorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DCMotorElm', 64);
function DCVoltageElm(){
  VoltageElm.call(this);
}

defineClass(189, 20, $intern_27, DCVoltageElm);
var Lcom_lushprojects_circuitjs1_client_DCVoltageElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DCVoltageElm', 189);
function DFlipFlopElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.pins[2].value_0 = !this.pins[1].value_0;
  this.justLoaded = true;
}

defineClass(207, 10, $intern_18, DFlipFlopElm);
_.execute_0 = function execute_4(){
  var isReset, isSet;
  if (this.justLoaded) {
    this.justLoaded = false;
    return;
  }
  isSet = false;
  isReset = false;
  (this.flags & 4) != 0 && this.pins[5].value_0 != ((this.flags & 8) != 0) && (isSet = true);
  ((this.flags & 2) != 0 || (this.flags & 4) != 0) && this.pins[4].value_0 != ((this.flags & 8) != 0) && (isReset = true);
  if (isSet || isReset) {
    this.pins[1].output || (console.log('pin 1 is not an output!') , undefined);
    this.pins[1].value_0 = false;
    this.pins[2].output || (console.log('pin 2 is not an output!') , undefined);
    this.pins[2].value_0 = false;
    isSet && (this.pins[1].output || (console.log('pin 1 is not an output!') , undefined) , this.pins[1].value_0 = true);
    isReset && (this.pins[2].output || (console.log('pin 2 is not an output!') , undefined) , this.pins[2].value_0 = true);
  }
   else {
    this.pins[3].value_0 && !this.lastClock && $writeOutput(this, 1, this.pins[0].value_0);
    $writeOutput(this, 2, !this.pins[1].value_0);
  }
  this.lastClock = this.pins[3].value_0;
}
;
_.getDumpType = function getDumpType_29(){
  return 155;
}
;
_.getPostCount = function getPostCount_25(){
  return 4 + ((this.flags & 2) != 0 || (this.flags & 4) != 0?1:0) + ((this.flags & 4) != 0?1:0);
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_20(){
  return 2;
}
;
_.reset_0 = function reset_12(){
  $reset_0(this);
  this.volts[2] = this.highVoltage;
  this.pins[2].value_0 = true;
}
;
_.setupPins = function setupPins_12(){
  this.sizeX = 2;
  this.sizeY = 3;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 4 + ((this.flags & 2) != 0 || (this.flags & 4) != 0?1:0) + ((this.flags & 4) != 0?1:0), 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'D');
  this.pins[1] = new ChipElm$Pin(this, 0, 3, 'Q');
  this.pins[1].output = this.pins[1].state = true;
  this.pins[2] = new ChipElm$Pin(this, (this.flags & 4) != 0?1:2, 3, 'Q');
  this.pins[2].output = true;
  this.pins[3] = new ChipElm$Pin(this, 1, 2, '');
  this.pins[3].clock = true;
  if ((this.flags & 4) != 0) {
    this.pins[5] = new ChipElm$Pin(this, 2, 2, 'S');
    this.pins[4] = new ChipElm$Pin(this, 2, 3, 'R');
  }
   else {
    ((this.flags & 2) != 0 || (this.flags & 4) != 0) && (this.pins[4] = new ChipElm$Pin(this, 2, 2, 'R'));
  }
}
;
_.justLoaded = false;
var Lcom_lushprojects_circuitjs1_client_DFlipFlopElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DFlipFlopElm', 207);
function DPDTSwitchElm(xa, ya, xb, yb, f, st){
  SwitchElm.call(this, xa, ya, xb, yb, f, st);
  try {
    this.poleCount = (new Integer_0($nextToken(st))).value_0;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(107, 23, {4:1, 107:1, 7:1, 23:1}, DPDTSwitchElm);
_.calculateCurrent = function calculateCurrent_10(){
  var i;
  if (this.resistance > 0)
    for (i = 0; i != this.poleCount; i++)
      this.currents_0[i] = (this.volts[i * 3] - this.volts[i * 3 + 1 + this.position]) / this.resistance;
}
;
_.dumpXml = function dumpXml_21(doc, elem){
  $dumpXml_1(this, elem);
  dumpAttr_0(elem, 'po', this.poleCount);
}
;
_.getConnection = function getConnection_14(n1, n2){
  var i;
  for (i = 0; i != this.poleCount; i++)
    if ($comparePair(n1, n2, i * 3, i * 3 + 1 + this.position))
      return true;
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_9(n){
  var n3, t;
  t = n / 3 | 0;
  n3 = n % 3;
  if (n3 == 0)
    return -this.currents_0[t];
  if (n3 == this.position + 1)
    return this.currents_0[t];
  return 0;
}
;
_.getDumpType = function getDumpType_30(){
  return 429;
}
;
_.getPost = function getPost_8(n){
  var n3, t;
  t = n / 3 | 0;
  n3 = n % 3;
  if (n3 == 0)
    return this.polePosts[t];
  return this.throwPosts[t * 2 + n3 - 1];
}
;
_.getPostCount = function getPostCount_26(){
  return 3 * this.poleCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_21(){
  return this.resistance > 0?0:this.poleCount;
}
;
_.getXmlDumpType = function getXmlDumpType_10(){
  return 'dpdt';
}
;
_.isRemovableWire = function isRemovableWire_4(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent_5(){
  return this.resistance == 0;
}
;
_.setCurrent = function setCurrent_6(vs, c){
  var i;
  for (i = 0; i != this.poleCount; i++)
    vs == this.voltageSources[i] && (this.currents_0[i] = c);
}
;
_.setPoints = function setPoints_19(){
  var i, offset;
  $setPoints_3(this);
  $calcLeads(this, 32);
  this.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, this.poleCount, 0, 1);
  this.throwPosts = $newPointArray(2 * this.poleCount);
  this.throwLeads = $newPointArray(4 * this.poleCount);
  this.poleLeads = $newPointArray(this.poleCount);
  this.polePosts = $newPointArray(this.poleCount);
  $newPointArray(2);
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, this.poleCount, 15, 1);
  for (i = 0; i != this.poleCount; i++) {
    offset = -i * 16 * 3;
    $interpPoint_2(this.point1, this.point2, this.polePosts[i], 0, offset);
    $interpPoint_2(this.lead1, this.lead2, this.poleLeads[i], 0, offset);
    $interpPoint_2(this.point1, this.point2, this.throwPosts[i * 2], 1, offset - 16);
    $interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4], 1, offset - 16);
    $interpPoint_2(this.point1, this.point2, this.throwPosts[i * 2 + 1], 1, offset + 16);
    $interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 1], 1, offset + 16);
    $interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 2], 1, offset + 5.28);
    (this.flags & 2) != 0?$interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 3], 1.2, offset - 5.28):$interpPoint_2(this.lead1, this.lead2, this.throwLeads[i * 4 + 3], 1, offset - 16);
  }
}
;
_.setVoltageSource = function setVoltageSource_10(j, vs){
  this.voltageSources[j] = vs;
  $setNodes(vs, this.nodes[j * 3], this.nodes[this.position + 1 + j * 3]);
}
;
_.stamp = function stamp_23(){
  var i;
  for (i = 0; i != this.poleCount; i++) {
    this.resistance > 0?$stampResistor(this.nodes[i * 3], this.nodes[this.position + 1 + i * 3], this.resistance):$stampVoltageSource_1(this.voltageSources[i]);
  }
}
;
_.validate = function validate_9(){
  var fpi, i;
  if (this.resistance > 0)
    return true;
  for (i = 0; i != this.poleCount; i++) {
    fpi = new FindPathInfo(2, this, this.nodes[i * 3], sim);
    if ($findPath(fpi, $getNode(this, i * 3 + 1 + this.position))) {
      this.resistance = $intern_28;
      return false;
    }
  }
  return true;
}
;
_.poleCount = 0;
var Lcom_lushprojects_circuitjs1_client_DPDTSwitchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DPDTSwitchElm', 107);
function $clinit_DarlingtonElm(){
  $clinit_DarlingtonElm = emptyMethod;
  modelExternalNodes_0 = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [1, 2, 3]);
}

function DarlingtonElm(xx, yy, pnpflag){
  CompositeElm_1.call(this, xx, yy, modelString_0, modelExternalNodes_0);
  this.pnp = pnpflag?-1:1;
  castTo($get_2(this.compElmList, 0), 21).pnp = this.pnp;
  castTo($get_2(this.compElmList, 1), 21).pnp = this.pnp;
}

defineClass(72, 65, $intern_37);
_.dumpXml = function dumpXml_22(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'pnp', this.pnp);
}
;
_.getDumpType_0 = function getDumpType_31(){
  return 400;
}
;
_.getDumpType = function(){
  return this.getDumpType_0();
}
;
_.getXmlDumpType = function getXmlDumpType_11(){
  return 'dar';
}
;
_.reset_1 = function reset_13(){
  $reset_2(this);
}
;
_.setPoints = function setPoints_20(){
  var hs2, pt;
  $setPoints(this);
  hs2 = 16 * this.dsign * this.pnp;
  this.coll = $newPointArray(2);
  this.coll2 = $newPointArray(2);
  this.emit = $newPointArray(2);
  $interpPoint2(this.point1, this.point2, this.coll[0], this.emit[0], 1, hs2);
  this.coll2[0] = $interpPoint_0(this.point1, this.point2, 1, hs2 - 5 * this.dsign * this.pnp);
  this.rect = $newPointArray(4);
  $interpPoint2(this.point1, this.point2, this.rect[0], this.rect[1], 1 - 16 / this.dn, 16);
  $interpPoint2(this.point1, this.point2, this.rect[2], this.rect[3], 1 - 13 / this.dn, 16);
  $interpPoint2(this.point1, this.point2, this.coll[1], this.emit[1], 1 - 13 / this.dn, 6 * this.dsign * this.pnp);
  this.coll2[1] = $interpPoint_0(this.point1, this.point2, 1 - 13 / this.dn, this.dsign * this.pnp);
  this.base = new Point;
  $interpPoint_1(this.point1, this.point2, this.base, 1 - 16 / this.dn);
  $createPolygon_0(this.rect[0], this.rect[2], this.rect[3], this.rect[1]);
  if (this.pnp == 1)
    $calcArrow(this.emit[1], this.emit[0], 8, 4);
  else {
    pt = $interpPoint_0(this.point1, this.point2, 1 - 11 / this.dn, -5 * this.dsign * this.pnp);
    $calcArrow(this.emit[0], pt, 8, 4);
  }
  $setPost(this, 0, this.point1);
  $setPost(this, 1, this.coll[0]);
  $setPost(this, 2, this.emit[0]);
}
;
_.pnp = 0;
var modelExternalNodes_0, modelString_0 = 'NTransistorElm 1 2 4\rNTransistorElm 4 2 3';
var Lcom_lushprojects_circuitjs1_client_DarlingtonElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DarlingtonElm', 72);
function $reset_3(this$static){
  this$static.dataPtr = 0;
  this$static.dataFull = false;
  this$static.lastTimeStepCount = 0;
}

function $setDataCount(this$static, ct){
  this$static.dataCount = ct;
  this$static.data_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.dataCount, 15, 1);
  this$static.dataPtr = 0;
  this$static.dataFull = false;
}

function $stepFinished(this$static){
  if (this$static.lastTimeStepCount == sim.timeStepCount)
    return;
  this$static.data_0[this$static.dataPtr++] = this$static.volts[0];
  this$static.lastTimeStepCount = sim.timeStepCount;
  if (this$static.dataPtr >= this$static.dataCount) {
    this$static.dataPtr = 0;
    this$static.dataFull = true;
  }
}

defineClass(54, 4, {4:1, 54:1, 7:1});
_.dumpXml = function dumpXml_23(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'dc', this.dataCount);
}
;
_.getDumpType = function getDumpType_32(){
  return 210;
}
;
_.getPostCount = function getPostCount_27(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_6(){
  return this.volts[0];
}
;
_.reset_0 = function reset_14(){
  $reset_3(this);
}
;
_.setDataCount = function setDataCount(ct){
  $setDataCount(this, ct);
}
;
_.setPoints = function setPoints_21(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 8 / this.dn);
}
;
_.stepFinished = function stepFinished_8(){
  $stepFinished(this);
}
;
_.dataCount = 0;
_.dataFull = false;
_.dataPtr = 0;
_.lastTimeStepCount = 0;
var Lcom_lushprojects_circuitjs1_client_DataRecorderElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DataRecorderElm', 54);
function $readSelectValue(this$static){
  var i, sel;
  sel = 0;
  for (i = 0; i < this$static.selectBitCount; i++)
    this$static.pins[this$static.selectPin + i].value_0 && (sel |= 1 << i);
  return sel;
}

function $setupPins_5(this$static){
  var g, i, inputPinCount, n, outputPinCount;
  this$static.selectBitCount == 0 && (this$static.selectBitCount = 2);
  this$static.outputCount = 1 << this$static.selectBitCount;
  if (this$static.outputMode == 2) {
    inputPinCount = this$static.dataBusWidth;
    outputPinCount = this$static.outputCount * this$static.dataBusWidth;
    this$static.sizeX = this$static.selectBitCount + 1;
    this$static.sizeY = this$static.outputCount + 1;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, inputPinCount + this$static.selectBitCount + outputPinCount, 0, 1);
    this$static.inputPin = 0;
    for (i = 0; i < this$static.dataBusWidth; i++) {
      this$static.pins[i] = new ChipElm$Pin(this$static, 0, 2, 'Q');
      this$static.pins[i].busWidth = this$static.dataBusWidth;
      this$static.pins[i].busZ = i;
    }
    this$static.selectPin = inputPinCount;
    for (i = 0; i < this$static.selectBitCount; i++) {
      n = this$static.selectPin + i;
      if ((this$static.flags & 8) != 0) {
        this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'S');
        this$static.pins[n].busWidth = this$static.selectBitCount;
        this$static.pins[n].busZ = i;
      }
       else {
        this$static.pins[n] = new ChipElm$Pin(this$static, i + 1, 1, 'S' + i);
      }
    }
    this$static.outputPin = this$static.selectPin + this$static.selectBitCount;
    for (g = 0; g < this$static.outputCount; g++) {
      for (i = 0; i < this$static.dataBusWidth; i++) {
        n = this$static.outputPin + g * this$static.dataBusWidth + i;
        this$static.pins[n] = new ChipElm$Pin(this$static, g, 3, 'Q' + g);
        this$static.pins[n].output = true;
        this$static.pins[n].busWidth = this$static.dataBusWidth;
        this$static.pins[n].busZ = i;
      }
    }
  }
   else if (this$static.outputMode == 1) {
    this$static.sizeX = this$static.selectBitCount + 1;
    this$static.sizeY = 3;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 1 + this$static.selectBitCount + this$static.outputCount, 0, 1);
    this$static.inputPin = 0;
    this$static.pins[0] = new ChipElm$Pin(this$static, 0, 2, 'Q');
    this$static.selectPin = 1;
    for (i = 0; i < this$static.selectBitCount; i++) {
      n = this$static.selectPin + i;
      if ((this$static.flags & 8) != 0) {
        this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'S');
        this$static.pins[n].busWidth = this$static.selectBitCount;
        this$static.pins[n].busZ = i;
      }
       else {
        this$static.pins[n] = new ChipElm$Pin(this$static, i + 1, 1, 'S' + i);
      }
    }
    this$static.outputPin = this$static.selectPin + this$static.selectBitCount;
    for (i = 0; i < this$static.outputCount; i++) {
      n = this$static.outputPin + i;
      this$static.pins[n] = new ChipElm$Pin(this$static, 1, 3, 'Q');
      this$static.pins[n].output = true;
      this$static.pins[n].busWidth = this$static.outputCount;
      this$static.pins[n].busZ = i;
    }
  }
   else {
    this$static.sizeX = 1 + this$static.selectBitCount;
    this$static.sizeY = 1 + this$static.outputCount;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 1 + this$static.selectBitCount + this$static.outputCount, 0, 1);
    this$static.outputPin = 0;
    for (i = 0; i < this$static.outputCount; i++) {
      this$static.pins[i] = new ChipElm$Pin(this$static, i, 3, 'Q' + i);
      this$static.pins[i].output = true;
    }
    this$static.selectPin = this$static.outputCount;
    for (i = 0; i < this$static.selectBitCount; i++) {
      n = this$static.selectPin + i;
      if ((this$static.flags & 8) != 0) {
        this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'S');
        this$static.pins[n].busWidth = this$static.selectBitCount;
        this$static.pins[n].busZ = i;
      }
       else {
        this$static.pins[n] = new ChipElm$Pin(this$static, i, 1, 'S' + i);
      }
    }
    this$static.inputPin = this$static.outputCount + this$static.selectBitCount;
    this$static.pins[this$static.inputPin] = new ChipElm$Pin(this$static, 0, 2, 'Q');
  }
  $allocNodes(this$static);
}

function DeMultiplexerElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.dataBusWidth = 4;
  try {
    this.selectBitCount = __parseAndValidateInt($nextToken(st), 10);
    $setupPins_5(this);
    $allocNodes(this);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(143, 10, {10:1, 4:1, 143:1, 7:1}, DeMultiplexerElm);
_.dumpXml = function dumpXml_24(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'se', this.selectBitCount);
  this.outputMode != 0 && dumpAttr_0(elem, 'om', this.outputMode);
  this.dataBusWidth != 4 && dumpAttr_0(elem, 'dw', this.dataBusWidth);
}
;
_.execute_0 = function execute_5(){
  var g, i, i0, selectedValue;
  selectedValue = $readSelectValue(this);
  if (this.outputMode == 2) {
    for (g = 0; g < this.outputCount; g++)
      for (i0 = 0; i0 < this.dataBusWidth; i0++)
        this.pins[this.outputPin + g * this.dataBusWidth + i0].value_0 = false;
    for (i = 0; i < this.dataBusWidth; i++)
      this.pins[this.outputPin + selectedValue * this.dataBusWidth + i].value_0 = this.pins[this.inputPin + i].value_0;
  }
   else if (this.outputMode == 1) {
    for (i = 0; i < this.outputCount; i++)
      this.pins[this.outputPin + i].value_0 = false;
    this.pins[this.outputPin + selectedValue].value_0 = this.pins[this.inputPin].value_0;
  }
   else {
    for (i = 0; i < this.outputCount; i++)
      this.pins[this.outputPin + i].value_0 = false;
    this.pins[this.outputPin + selectedValue].value_0 = this.pins[this.inputPin].value_0;
  }
}
;
_.getDumpType = function getDumpType_33(){
  return 185;
}
;
_.getPostCount = function getPostCount_28(){
  if (this.outputMode == 2)
    return this.dataBusWidth + this.selectBitCount + this.outputCount * this.dataBusWidth;
  if (this.outputMode == 1)
    return 1 + this.selectBitCount + this.outputCount;
  return 1 + this.selectBitCount + this.outputCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_22(){
  if (this.outputMode == 2)
    return this.outputCount * this.dataBusWidth;
  return this.outputCount;
}
;
_.getXmlDumpType = function getXmlDumpType_12(){
  return 'dmux';
}
;
_.setupPins = function setupPins_13(){
  $setupPins_5(this);
}
;
_.dataBusWidth = 0;
_.inputPin = 0;
_.outputCount = 0;
_.outputMode = 0;
_.outputPin = 0;
_.selectBitCount = 0;
_.selectPin = 0;
var Lcom_lushprojects_circuitjs1_client_DeMultiplexerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DeMultiplexerElm', 143);
function $setupPins_6(this$static){
  this$static.sizeX = 3;
  this$static.sizeY = this$static.bitOrder == 2?2:this$static.bitCount;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.bitCount, 0, 1);
  $makeBitPins(this$static, this$static.bitCount, 0, 2, 0, 'I', false, false, false);
  $allocNodes(this$static);
}

function DecimalDisplayElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.bitCount = 4;
  try {
    this.bitCount = __parseAndValidateInt($nextToken(st), 10);
    this.displayMode = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $setupPins_6(this);
}

defineClass(87, 10, {10:1, 4:1, 87:1, 7:1}, DecimalDisplayElm);
_.dumpXml = function dumpXml_25(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'bc', this.bitCount);
  dumpAttr_0(elem, 'dm', this.displayMode);
}
;
_.getDumpType = function getDumpType_34(){
  return 419;
}
;
_.getPostCount = function getPostCount_29(){
  return this.bitCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_23(){
  return 0;
}
;
_.getXmlDumpType = function getXmlDumpType_13(){
  return 'dd';
}
;
_.setupPins = function setupPins_14(){
  $setupPins_6(this);
}
;
_.bitCount = 0;
_.displayMode = 0;
var Lcom_lushprojects_circuitjs1_client_DecimalDisplayElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DecimalDisplayElm', 87);
function DelayBufferElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.delay = __parseAndValidateDouble($nextToken(st));
  this.threshold = 2.5;
  this.highVoltage = 5;
  try {
    this.threshold = __parseAndValidateDouble($nextToken(st));
    this.highVoltage = __parseAndValidateDouble($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(136, 4, {4:1, 136:1, 7:1}, DelayBufferElm);
_.doStep = function doStep_18(){
  var inState, outState;
  inState = this.volts[0] > this.threshold;
  outState = this.volts[1] > this.threshold;
  inState != outState?sim.t >= this.delayEndTime && (outState = inState):(this.delayEndTime = sim.t + this.delay);
  $updateVoltageSource(this.voltSource_0, outState?this.highVoltage:0);
}
;
_.dumpXml = function dumpXml_26(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'dl', this.delay);
  dumpAttr(elem, 'th', this.threshold);
  dumpAttr(elem, 'hv', this.highVoltage);
}
;
_.getConnection = function getConnection_15(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_10(n){
  if (n == 1)
    return this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_35(){
  return 422;
}
;
_.getVoltageDiff = function getVoltageDiff_7(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_24(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_9(n1){
  return n1 == 1;
}
;
_.setHighVoltage = function setHighVoltage_3(hv){
  this.highVoltage = hv;
}
;
_.setPoints = function setPoints_22(){
  var triPoints, ww;
  $setPoints(this);
  ww = 14;
  14 > this.dn / 2 && (ww = round_int(this.dn / 2));
  this.lead1 = $interpPoint(this.point1, this.point2, 0.5 - ww / this.dn);
  this.lead2 = $interpPoint(this.point1, this.point2, 0.5 + ww / this.dn);
  triPoints = $newPointArray(3);
  $interpPoint2(this.lead1, this.lead2, triPoints[0], triPoints[1], 0, 16);
  triPoints[2] = $interpPoint(this.point1, this.point2, 0.5 + ww / this.dn);
  $createPolygon_1(triPoints);
  $setBbox_0(this, this.point1, this.point2, 16);
}
;
_.stamp = function stamp_24(){
  $stampVoltageSource(ground, this.nodes[1], this.voltSource_0);
}
;
_.delay = 0;
_.delayEndTime = 0;
_.highVoltage = 0;
_.threshold = 0;
var Lcom_lushprojects_circuitjs1_client_DelayBufferElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DelayBufferElm', 136);
function DiacElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.onresistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.offresistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.breakdown = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.holdcurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.diode1 = new Diode(sim);
  this.diode2 = new Diode(sim);
  $setup(this.diode1, getModelWithName_1('default'));
  $setup(this.diode2, getModelWithName_1('default'));
}

defineClass(98, 4, {4:1, 98:1, 7:1}, DiacElm);
_.calculateCurrent = function calculateCurrent_11(){
  var r;
  r = this.state?this.onresistance:this.offresistance;
  this.current_1 = (this.volts[0] - this.volts[2]) / r + (this.volts[0] - this.volts[3]) / r;
}
;
_.doStep = function doStep_19(){
  var r;
  r = this.state?this.onresistance:this.offresistance;
  $stampResistor(this.nodes[0], this.nodes[2], r);
  $stampResistor(this.nodes[0], this.nodes[3], r);
  $doStep_0(this.diode1, this.volts[2] - this.volts[1]);
  $doStep_0(this.diode2, this.volts[1] - this.volts[3]);
}
;
_.dumpXml = function dumpXml_27(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ron', this.onresistance);
  dumpAttr(elem, 'roff', this.offresistance);
  dumpAttr(elem, 'bd', this.breakdown);
  dumpAttr(elem, 'hc', this.holdcurrent);
}
;
_.getDumpType = function getDumpType_36(){
  return 203;
}
;
_.getInternalNodeCount = function getInternalNodeCount_6(){
  return 2;
}
;
_.nonLinear_0 = function nonLinear_6(){
  return true;
}
;
_.setPoints = function setPoints_23(){
  var i, p1, p2, p3, sgn;
  $setPoints(this);
  $calcLeads(this, 16);
  this.plate1 = $newPointArray(2);
  this.plate2 = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, this.plate1[0], this.plate1[1], 0, 16);
  $interpPoint2(this.lead1, this.lead2, this.plate2[0], this.plate2[1], 1, 16);
  this.arrows = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Polygon_2_classLit, $intern_10, 99, 2, 0, 1);
  for (i = 0; i != 2; i++) {
    sgn = -1 + i * 2;
    p1 = $interpPoint_0(this.lead1, this.lead2, i, 8 * sgn);
    p2 = $interpPoint_0(this.lead1, this.lead2, 1 - i, 16 * sgn);
    p3 = $interpPoint_0(this.lead1, this.lead2, 1 - i, 0);
    this.arrows[i] = $createPolygon(p1, p2, p3);
  }
}
;
_.stamp = function stamp_25(){
  $stamp_0(this.diode1, this.nodes[2], this.nodes[1]);
  $stamp_0(this.diode2, this.nodes[1], this.nodes[3]);
}
;
_.startIteration = function startIteration_4(){
  var vd;
  vd = this.volts[0] - this.volts[1];
  $wnd.Math.abs(this.current_1) < this.holdcurrent && (this.state = false);
  $wnd.Math.abs(vd) > this.breakdown && (this.state = true);
}
;
_.breakdown = 0;
_.holdcurrent = 0;
_.offresistance = 0;
_.onresistance = 0;
_.state = false;
var Lcom_lushprojects_circuitjs1_client_DiacElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DiacElm', 98);
function $calculateCurrent_0(this$static, voltdiff){
  if (voltdiff >= 0 || this$static.zvoltage == 0)
    return this$static.leakage * ($wnd.Math.exp(voltdiff * this$static.vdcoef) - 1);
  return this$static.leakage * ($wnd.Math.exp(voltdiff * this$static.vdcoef) - $wnd.Math.exp((-voltdiff - this$static.zoffset) * $intern_38) - 1);
}

function $doStep_0(this$static, voltdiff){
  var eval_0, geq, gmin, nc;
  $wnd.Math.abs(voltdiff - this$static.lastvoltdiff) > $intern_32 && (this$static.sim.converged = false);
  voltdiff = $limitStep(this$static, voltdiff, this$static.lastvoltdiff);
  this$static.lastvoltdiff = voltdiff;
  gmin = this$static.leakage * $intern_32;
  if (this$static.sim.subIterations > 100) {
    gmin = $wnd.Math.exp(-9 * $wnd.Math.log(10) * (1 - this$static.sim.subIterations / 3000));
    gmin > 0.1 && (gmin = 0.1);
  }
  if (voltdiff >= 0 || this$static.zvoltage == 0) {
    eval_0 = $wnd.Math.exp(voltdiff * this$static.vdcoef);
    geq = this$static.vdcoef * this$static.leakage * eval_0 + gmin;
    nc = (eval_0 - 1) * this$static.leakage - geq * voltdiff;
    $stampConductance(this$static.nodes[0], this$static.nodes[1], geq);
    $stampCurrentSource(this$static.nodes[0], this$static.nodes[1], nc);
  }
   else {
    geq = this$static.leakage * (this$static.vdcoef * $wnd.Math.exp(voltdiff * this$static.vdcoef) + $intern_38 * $wnd.Math.exp((-voltdiff - this$static.zoffset) * $intern_38)) + gmin;
    nc = this$static.leakage * ($wnd.Math.exp(voltdiff * this$static.vdcoef) - $wnd.Math.exp((-voltdiff - this$static.zoffset) * $intern_38) - 1) + geq * -voltdiff;
    $stampConductance(this$static.nodes[0], this$static.nodes[1], geq);
    $stampCurrentSource(this$static.nodes[0], this$static.nodes[1], nc);
  }
}

function $limitStep(this$static, vnew, vold){
  var arg;
  if (vnew > this$static.vcrit && $wnd.Math.abs(vnew - vold) > this$static.vscale + this$static.vscale) {
    if (vold > 0) {
      arg = 1 + (vnew - vold) / this$static.vscale;
      arg > 0?(vnew = vold + this$static.vscale * $wnd.Math.log(arg)):(vnew = this$static.vcrit);
    }
     else {
      vnew = this$static.vscale * $wnd.Math.log(vnew / this$static.vscale);
    }
    this$static.sim.converged = false;
  }
   else if (vnew < 0 && this$static.zoffset != 0) {
    vnew = -vnew - this$static.zoffset;
    vold = -vold - this$static.zoffset;
    if (vnew > this$static.vzcrit && $wnd.Math.abs(vnew - vold) > 0.05173) {
      if (vold > 0) {
        arg = 1 + (vnew - vold) / $intern_39;
        arg > 0?(vnew = vold + $intern_39 * $wnd.Math.log(arg)):(vnew = this$static.vzcrit);
      }
       else {
        vnew = $intern_39 * $wnd.Math.log(vnew / $intern_39);
      }
      this$static.sim.converged = false;
    }
    vnew = -(vnew + this$static.zoffset);
  }
  return vnew;
}

function $setup(this$static, model){
  this$static.leakage = model.saturationCurrent;
  this$static.zvoltage = model.breakdownVoltage;
  this$static.vscale = model.vscale;
  this$static.vdcoef = model.vdcoef;
  this$static.vcrit = this$static.vscale * $wnd.Math.log(this$static.vscale / ($wnd.Math.sqrt(2) * this$static.leakage));
  this$static.vzcrit = $intern_39 * $wnd.Math.log($intern_39 / ($wnd.Math.sqrt(2) * this$static.leakage));
  this$static.zvoltage == 0?(this$static.zoffset = 0):(this$static.zoffset = this$static.zvoltage - $wnd.Math.log(-(1 + -0.005 / this$static.leakage)) / $intern_38);
}

function $stamp_0(this$static, n0, n1){
  this$static.nodes[0] = n0;
  this$static.nodes[1] = n1;
}

function Diode(s){
  this.sim = s;
  this.nodes = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_CircuitNode_2_classLit, $intern_10, 27, 2, 0, 1);
}

defineClass(32, 1, {32:1}, Diode);
_.lastvoltdiff = 0;
_.leakage = 0;
_.vcrit = 0;
_.vdcoef = 0;
_.vscale = 0;
_.vzcrit = 0;
_.zoffset = 0;
_.zvoltage = 0;
var Lcom_lushprojects_circuitjs1_client_Diode_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Diode', 32);
function $dumpXml_5(this$static, doc, elem){
  this$static.model.builtIn || this$static.model.dumped || $dumpXml_6(this$static.model, doc);
  dumpAttr_1(elem, 'x', this$static.x_0 + ' ' + this$static.y_0 + ' ' + this$static.x2 + ' ' + this$static.y2);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr_1(elem, 'mo', this$static.modelName);
}

function $reset_4(this$static){
  this$static.diode.lastvoltdiff = 0;
  this$static.volts[0] = this$static.volts[1] = 0;
  this$static.hasResistance && (this$static.volts[2] = 0);
}

function $setPoints_8(this$static){
  var pa;
  $setPoints(this$static);
  $calcLeads(this$static, 16);
  this$static.cathode_0 = $newPointArray(2);
  pa = $newPointArray(2);
  $interpPoint2(this$static.lead1, this$static.lead2, pa[0], pa[1], 0, 8);
  $interpPoint2(this$static.lead1, this$static.lead2, this$static.cathode_0[0], this$static.cathode_0[1], 1, 8);
  $createPolygon(pa[0], pa[1], this$static.lead2);
}

function $setup_0(this$static){
  this$static.model = getModelWithNameOrCopy_0(this$static.modelName, this$static.model);
  this$static.modelName = this$static.model.name_0;
  $setup(this$static.diode, this$static.model);
  this$static.hasResistance = this$static.model.seriesResistance > 0;
  this$static.diodeEndNode = this$static.hasResistance?2:1;
  $allocNodes(this$static);
}

function $stamp_1(this$static){
  if (this$static.hasResistance) {
    $stamp_0(this$static.diode, this$static.nodes[0], this$static.nodes[2]);
    $stampResistor(this$static.nodes[1], this$static.nodes[2], this$static.model.seriesResistance);
  }
   else 
    $stamp_0(this$static.diode, this$static.nodes[0], this$static.nodes[1]);
}

function DiodeElm(){
  CircuitElm.call(this, 0, 0);
  this.modelName = lastModelName_0;
  this.diode = new Diode(sim);
  $setup_0(this);
}

function DiodeElm_0(xa, ya, xb, yb, f, st){
  var fwdrop;
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.diode = new Diode(sim);
  fwdrop = 0.805904783;
  if ((f & 2) != 0) {
    this.modelName = unescape_0($nextToken(st));
  }
   else {
    if ((f & 1) > 0) {
      try {
        fwdrop = $doubleValue(__parseAndValidateDouble($nextToken(st)));
      }
       catch ($e0) {
        $e0 = toJava($e0);
        if (!instanceOf($e0, 13))
          throw toJs($e0);
      }
    }
    this.model = getModelWithParameters(fwdrop, 0);
    this.modelName = this.model.name_0;
  }
  $setup_0(this);
}

defineClass(35, 4, $intern_40, DiodeElm, DiodeElm_0);
_.calculateCurrent = function calculateCurrent_12(){
  this.current_1 = $calculateCurrent_0(this.diode, this.volts[0] - this.volts[this.diodeEndNode]);
}
;
_.doStep = function doStep_20(){
  $doStep_0(this.diode, this.volts[0] - this.volts[this.diodeEndNode]);
}
;
_.dumpXml = function dumpXml_28(doc, elem){
  $dumpXml_5(this, doc, elem);
}
;
_.dumpXmlModel = function dumpXmlModel_1(doc){
  this.model.builtIn || this.model.dumped || $dumpXml_6(this.model, doc);
}
;
_.getDumpType = function getDumpType_37(){
  return 100;
}
;
_.getInternalNodeCount = function getInternalNodeCount_7(){
  return this.hasResistance?1:0;
}
;
_.nonLinear_0 = function nonLinear_7(){
  return true;
}
;
_.reset_0 = function reset_15(){
  $reset_4(this);
}
;
_.setPoints = function setPoints_24(){
  $setPoints_8(this);
}
;
_.stamp = function stamp_26(){
  $stamp_1(this);
}
;
_.stepFinished = function stepFinished_9(){
  $wnd.Math.abs(this.current_1) > $intern_41 && $stop(sim, 'max current exceeded');
}
;
_.diodeEndNode = 0;
_.hasResistance = false;
var lastModelName_0 = 'default';
var Lcom_lushprojects_circuitjs1_client_DiodeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DiodeElm', 35);
function $dumpXml_6(this$static, doc){
  var elem;
  this$static.dumped = true;
  elem = $createElement(doc, 'dm');
  dumpAttr_1(elem, 'nm', this$static.name_0);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr(elem, 'is', this$static.saturationCurrent);
  dumpAttr(elem, 'rs', this$static.seriesResistance);
  dumpAttr(elem, 'n', this$static.emissionCoefficient);
  dumpAttr(elem, 'bv', this$static.breakdownVoltage);
  this$static.forwardCurrent > 0 && dumpAttr(elem, 'fi', this$static.forwardCurrent);
  $appendChild(castTo(build(getDocumentElement(doc.jsObject)), 55), elem);
}

function $setInternal(this$static){
  this$static.internal = true;
  return this$static;
}

function $undump_0(this$static, st){
  this$static.flags = (new Integer_0($nextToken(st))).value_0;
  this$static.saturationCurrent = __parseAndValidateDouble($nextToken(st));
  this$static.seriesResistance = __parseAndValidateDouble($nextToken(st));
  this$static.emissionCoefficient = __parseAndValidateDouble($nextToken(st));
  this$static.breakdownVoltage = __parseAndValidateDouble($nextToken(st));
  try {
    this$static.forwardCurrent = __parseAndValidateDouble($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $updateModel(this$static);
}

function $updateModel(this$static){
  this$static.vscale = this$static.emissionCoefficient * $intern_39;
  this$static.vdcoef = 1 / this$static.vscale;
  this$static.fwdrop = $wnd.Math.log(1 / this$static.saturationCurrent + 1) * this$static.emissionCoefficient * $intern_39;
}

function DiodeModel(){
  this.saturationCurrent = 1.0E-14;
  this.seriesResistance = 0;
  this.emissionCoefficient = 1;
  this.breakdownVoltage = 0;
  $updateModel(this);
}

function DiodeModel_0(sc, sr, ec, bv){
  this.saturationCurrent = sc;
  this.seriesResistance = sr;
  this.emissionCoefficient = ec;
  this.breakdownVoltage = bv;
  $updateModel(this);
}

function DiodeModel_1(copy){
  this.flags = copy.flags;
  this.saturationCurrent = copy.saturationCurrent;
  this.seriesResistance = copy.seriesResistance;
  this.emissionCoefficient = copy.emissionCoefficient;
  this.breakdownVoltage = copy.breakdownVoltage;
  this.forwardCurrent = copy.forwardCurrent;
  $updateModel(this);
}

function addDefaultModel(name_0, dm){
  $putStringValue(modelMap_0, name_0, dm);
  dm.builtIn = true;
  dm.name_0 = name_0;
}

function createModelMap(){
  if (modelMap_0)
    return;
  modelMap_0 = new HashMap;
  addDefaultModel('spice-default', new DiodeModel_0(1.0E-14, 0, 1, 0));
  addDefaultModel('default', new DiodeModel_0($intern_42, 0, 2, 0));
  addDefaultModel('default-zener', new DiodeModel_0($intern_42, 0, 2, 5.6));
  addDefaultModel('old-default-led', $setInternal(new DiodeModel_0(2.2349907006671927E-18, 0, 2, 0)));
  addDefaultModel('default-led', new DiodeModel_0(9.32E-11, 0.042, 3.73, 0));
  addDefaultModel('default-optocoupler-led', new DiodeModel_0(1.714E-7, 0, 4.077, 0));
  addDefaultModel('1N5711', new DiodeModel_0(3.15E-7, 2.8, 2.03, 70));
  addDefaultModel('1N5712', new DiodeModel_0(6.8E-10, 12, 1.003, 20));
  addDefaultModel('BAT85', new DiodeModel_0(2.076E-7, 2.326, 1.023, 33));
  addDefaultModel('1N34', $setInternal(new DiodeModel_0(2.0E-10, 0.084, 2.19, 60)));
  addDefaultModel('1N4004', new DiodeModel_0(1.88E-8, 0.0286, 2, 400));
  addDefaultModel('1N4148', new DiodeModel_0(4.352E-9, 0.6458, 1.906, 75));
  addDefaultModel('x2n2646-emitter', $setInternal(new DiodeModel_0(2.13E-11, 0, 1.8, 0)));
  loadInternalModel('~tl431ed-d_ed 0 1e-14 5 1 0 0');
  loadInternalModel('~lm317-dz 0 1e-14 0 1 6.3 0');
}

function getModelWithName_1(name_0){
  var lm;
  createModelMap();
  lm = castTo($getStringValue(modelMap_0, name_0), 24);
  if (lm)
    return lm;
  lm = new DiodeModel;
  lm.name_0 = name_0;
  $putStringValue(modelMap_0, name_0, lm);
  return lm;
}

function getModelWithNameOrCopy_0(name_0, oldmodel){
  var lm;
  createModelMap();
  lm = castTo($getStringValue(modelMap_0, name_0), 24);
  if (lm)
    return lm;
  if (!oldmodel) {
    console.log('model not found: ' + name_0);
    return getModelWithName_1('default');
  }
  lm = new DiodeModel_1(oldmodel);
  lm.name_0 = name_0;
  $putStringValue(modelMap_0, name_0, lm);
  return lm;
}

function getModelWithParameters(fwdrop, zvoltage){
  var dm, dm0, it, leakage, name_0, pair;
  createModelMap();
  it = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(modelMap_0)).this$01);
  while (it.hasNext) {
    pair = $next(it);
    dm0 = castTo(pair.getValue(), 24);
    if ($wnd.Math.abs(dm0.fwdrop - fwdrop) < $intern_43 && dm0.seriesResistance == 0 && $wnd.Math.abs(dm0.breakdownVoltage - zvoltage) < $intern_43 && dm0.emissionCoefficient == 2)
      return dm0;
  }
  leakage = 1 / ($wnd.Math.exp(fwdrop * 19.331142470520007) - 1);
  name_0 = 'fwdrop=' + fwdrop;
  zvoltage != 0 && (name_0 = name_0 + ' zvoltage=' + zvoltage);
  dm = getModelWithName_1(name_0);
  dm.saturationCurrent = leakage;
  dm.emissionCoefficient = 2;
  dm.breakdownVoltage = zvoltage;
  $updateModel(dm);
  return dm;
}

function loadInternalModel(s){
  var dm, st, name_0, dm_0;
  st = new StringTokenizer(s);
  dm = (name_0 = unescape_0($nextToken(st)) , dm_0 = getModelWithName_1(name_0) , $undump_0(dm_0, st) , dm_0);
  dm.builtIn = dm.internal = true;
}

defineClass(24, 1, {24:1, 7:1, 106:1}, DiodeModel, DiodeModel_0, DiodeModel_1);
_.breakdownVoltage = 0;
_.builtIn = false;
_.dumped = false;
_.emissionCoefficient = 0;
_.flags = 0;
_.forwardCurrent = 0;
_.fwdrop = 0;
_.internal = false;
_.saturationCurrent = 0;
_.seriesResistance = 0;
_.vdcoef = 0;
_.vscale = 0;
var modelMap_0;
var Lcom_lushprojects_circuitjs1_client_DiodeModel_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'DiodeModel', 24);
function configure(element, fresh){
  var a, b;
  if (instanceOf(element, 72)) {
    a = castTo(element, 72);
    b = castTo(fresh, 72);
    $setBeta(castTo($get_2(a.compElmList, 0), 21), castTo($get_2(b.compElmList, 0), 21).beta_0);
    $setBeta(castTo($get_2(a.compElmList, 1), 21), castTo($get_2(b.compElmList, 1), 21).beta_0);
  }
   else if (instanceOf(element, 133)) {
    a = castTo(element, 133);
    b = castTo(fresh, 133);
    configureOTA(a, b.negVolt, b.posVolt);
  }
   else if (instanceOf(element, 134)) {
    a = castTo(element, 134);
    b = castTo(fresh, 134);
    configureOptocoupler(a, b.ctr, b.diode.modelName);
  }
}

function configureOTA(p, negative, positive){
  p.negVolt = negative;
  p.posVolt = positive;
  castTo($get_2(p.compElmList, 0), 34).maxVoltage = negative;
  castTo($get_2(p.compElmList, 1), 34).maxVoltage = positive;
}

function configureOptocoupler(part, ctr, model){
  var expression, source;
  source = castTo($get_2(part.compElmList, 1), 112);
  expression = source.exprString;
  $setExpr(source, ctr + $substring(expression, $indexOf_0(expression, fromCodePoint(42))));
  part.ctr = ctr;
  part.diode.modelName = model;
  $setup_0(part.diode);
}

function construct(f, x_0, y_0, x2, y2, flags){
  var adaptive, negative, part, positive, sign, state, type_0, v;
  type_0 = f[0];
  if ($equals_0(type_0, '400')) {
    require(f.length == 9 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid Darlington format');
    sign = __parseAndValidateInt(f[6], 10);
    require(sign == 1 || sign == -1, 'Invalid Darlington polarity');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 8]));
    part = sign == 1?new NDarlingtonElm(x_0, y_0):new PDarlingtonElm(x_0, y_0);
    part.x2 = x2;
    part.y2 = y2;
    $setBeta(castTo($get_2(part.compElmList, 0), 21), number_0(f, 7));
    $setBeta(castTo($get_2(part.compElmList, 1), 21), number_0(f, 8));
    return part;
  }
  if ($equals_0(type_0, '401')) {
    require(f.length == 6 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid comparator format');
    part = new ComparatorElm(x_0, y_0);
    part.x2 = x2;
    part.y2 = y2;
    $setSize_0(part, 2);
    return part;
  }
  if ($equals_0(type_0, 'nor')) {
    require(f.length == 6 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid Norton amplifier format');
    state = new StringTokenizer('2_default 2_default 0_2_-a 8_12_0_1000000_0_0_100000');
    return new NortonAmpElm(x_0, y_0, x2, y2, state);
  }
  if ($equals_0(type_0, '402')) {
    require(f.length == 8 && flags == 0 && x2 - x_0 == 96 && y_0 == 32 && y2 == 32, 'Invalid OTA format');
    negative = number_0(f, 6);
    positive = number_0(f, 7);
    require(positive > negative && !isNaN(positive - negative) && !(!isNaN(positive - negative) && !isFinite(positive - negative)), 'Invalid OTA supply range');
    part = new OTAElm(x_0, y_0);
    part.x2 = x2;
    part.y2 = y2;
    configureOTA(part, negative, positive);
    return part;
  }
  if ($equals_0(type_0, '407')) {
    require(f.length == 8 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid optocoupler format');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6]));
    require($equals_0(f[7], 'default-optocoupler-led') || $equals_0(f[7], 'default'), 'Unsupported optocoupler diode model');
    part = new OptocouplerElm(x_0, y_0);
    part.x2 = x2;
    part.y2 = y2;
    configureOptocoupler(part, number_0(f, 6), f[7]);
    return part;
  }
  if ($equals_0(type_0, '409')) {
    require(f.length == 10 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid real op amp format');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 8]));
    number_0(f, 7);
    v = __parseAndValidateInt(f[9], 10);
    require(v >= 0 && v <= 2, 'Invalid output integer parameter');
    return new OpAmpRealElm(x_0, y_0, x2, y2, flags, new StringTokenizer(f[6] + ' ' + f[7] + ' ' + f[8] + ' ' + f[9]));
  }
  if ($equals_0(type_0, '417')) {
    require(f.length == 6 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid unijunction format');
    adaptive = sim.adjustTimeStep;
    try {
      return new UnijunctionElm(x_0, y_0, x2, y2, (new StringTokenizer('') , flags));
    }
     finally {
      sim.adjustTimeStep = adaptive;
    }
  }
  return null;
}

function args_0(fields){
  var i, values;
  values = new StringBuilder;
  for (i = 6; i < fields.length; i++)
    $append($append_2(values, fields[i]));
  return new StringTokenizer(values.string);
}

function configure_0(old, fresh){
  var a, b;
  if (instanceOf(old, 131)) {
    $configureFrom(castTo(old, 131), castTo(fresh, 131));
  }
   else if (instanceOf(old, 136)) {
    a = castTo(old, 136);
    b = castTo(fresh, 136);
    a.delay = b.delay;
    a.threshold = b.threshold;
    a.highVoltage = b.highVoltage;
  }
   else if (instanceOf(old, 137)) {
    a = castTo(old, 137);
    b = castTo(fresh, 137);
    a.r_on = b.r_on;
    a.r_off = b.r_off;
    a.r_off_ground = b.r_off_ground;
    a.highVoltage = b.highVoltage;
  }
   else 
    instanceOf(old, 135) && (castTo(old, 135).gyrResistance = castTo(fresh, 135).gyrResistance);
}

function construct_0(fields, x_0, y_0, x2, y2, flags, dt){
  var capacitance, gyrator, i, pulldown, type_0;
  type_0 = fields[0];
  if ($equals_0(type_0, '412')) {
    require(fields.length == 10 && (flags & -3) == 0 && x_0 == x2 && y_0 == 32 && y2 == 64, 'Invalid crystal format');
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7, 8, 9]));
    for (i = 6; i <= 7; i++) {
      capacitance = number_0(fields, i);
      require(!isNaN(capacitance * 2 / dt) && !(!isNaN(capacitance * 2 / dt) && !isFinite(capacitance * 2 / dt)) && !isNaN(dt / (2 * capacitance)) && !(!isNaN(dt / (2 * capacitance)) && !isFinite(dt / (2 * capacitance))), 'Invalid crystal capacitance');
    }
    require(finite_0(dt / number_0(fields, 8)), 'Invalid crystal inductance');
    return new EngineBuildingBlockSupport$WorkerCrystal(x_0, y_0, x2, y2, flags, number_0(fields, 6), number_0(fields, 7), number_0(fields, 8), number_0(fields, 9));
  }
  if ($equals_0(type_0, '422')) {
    require(fields.length == 9 && flags == 0 && x_0 == x2 && y_0 == 32 && y2 == 64, 'Invalid delay buffer format');
    require(number_0(fields, 6) >= 0, 'Delay must be nonnegative');
    number_0(fields, 7);
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [8]));
    return new DelayBufferElm(x_0, y_0, x2, y2, flags, args_0(fields));
  }
  if (!$equals_0(type_0, '180') && !$equals_0(type_0, 'Gyrator'))
    return null;
  require(flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid building block geometry');
  if ($equals_0(type_0, '180')) {
    require(fields.length == 10, 'Invalid tristate buffer format');
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7, 9]));
    pulldown = number_0(fields, 8);
    require(pulldown >= 0 && (pulldown == 0 || !isNaN(1 / pulldown) && !(!isNaN(1 / pulldown) && !isFinite(1 / pulldown))), 'Invalid tristate buffer pulldown');
    return new TriStateElm(x_0, y_0, x2, y2, flags, args_0(fields));
  }
  require(fields.length == 7, 'Invalid gyrator format');
  positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6]));
  gyrator = new GyratorElm(x_0, y_0);
  gyrator.x2 = x2;
  gyrator.y2 = y2;
  gyrator.gyrResistance = number_0(fields, 6);
  return gyrator;
}

function $configure(this$static, parallelCapacitance, seriesCapacitance, inductance, resistance){
  $setCapacitance(this$static.parallel, parallelCapacitance);
  $setCapacitance(this$static.series, seriesCapacitance);
  $setInductance(this$static.coil, inductance);
  $setResistance(this$static.resistor, resistance);
}

function $configureFrom(this$static, fresh){
  $configure(this$static, fresh.parallel.capacitance, fresh.series.capacitance, fresh.coil.inductance, fresh.resistor.resistance);
}

function EngineBuildingBlockSupport$WorkerCrystal(x_0, y_0, x2, y2, flags, parallelCapacitance, seriesCapacitance, inductance, resistance){
  var element, element$iterator;
  CompositeElm.call(this, x_0, y_0, x2, y2, flags);
  this.parallel = new CapacitorElm;
  this.series = new CapacitorElm;
  this.coil = new InductorElm;
  this.resistor = new ResistorElm;
  this.compElmList = new Vector;
  $add_2(this.compElmList, this.parallel);
  $add_2(this.compElmList, this.series);
  $add_2(this.compElmList, this.coil);
  $add_2(this.compElmList, this.resistor);
  for (element$iterator = new ArrayList$1(this.compElmList.arrayList); element$iterator.i < element$iterator.this$01.array.length;) {
    element = castTo($next_0(element$iterator), 4);
    element.inComposite = true;
  }
  this.compNodeInfo = stampJavaTypeInfo(getClassLiteralForArray(Ljava_lang_String_2_classLit, 1), $intern_36, 2, 6, ['1 2', '1 3', '3 4', '4 2']);
  this.extNodeIds = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [1, 2]);
  this.numPosts = this.extNodeIds.length;
  this.posts = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, this.numPosts, 0, 1);
  $configure(this, parallelCapacitance, seriesCapacitance, inductance, resistance);
  $buildCompNodeList(this);
  $allocNodes(this);
  $reset_2(this);
}

defineClass(131, 65, {4:1, 7:1, 131:1}, EngineBuildingBlockSupport$WorkerCrystal);
_.getCurrent = function getCurrent_0(){
  return $getCurrentIntoNode(this, 1);
}
;
_.getDumpType = function getDumpType_38(){
  return 412;
}
;
_.setPoints = function setPoints_25(){
  $setPoints(this);
  $setPost(this, 0, this.point1);
  $setPost(this, 1, this.point2);
}
;
var Lcom_lushprojects_circuitjs1_client_EngineBuildingBlockSupport$WorkerCrystal_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineBuildingBlockSupport/WorkerCrystal', 131);
function configure_1(old, fresh){
  var a, b, previous, previousVoltages, timer;
  old.flags = fresh.flags;
  configure_12(old, fresh);
  configure_0(old, fresh);
  configure_8(old, fresh);
  configure(old, fresh);
  configure_9(old, fresh);
  configure_11(old, fresh);
  if (instanceOf(old, 20) && !instanceOf(old, 47)) {
    a = castTo(old, 20);
    b = castTo(fresh, 20);
    a.frequency != b.frequency && (a.freqTimeZero = b.frequency == 0?0:sim.t - a.frequency * (sim.t - a.freqTimeZero) / b.frequency);
  }
  if (instanceOf(old, 41)) {
    a = castTo(old, 41);
    b = castTo(fresh, 41);
    a.resistance = b.resistance;
  }
  if (instanceOf(old, 42)) {
    a = castTo(old, 42);
    b = castTo(fresh, 42);
    a.capacitance = b.capacitance;
    a.initialVoltage = b.initialVoltage;
    if (a.seriesResistance != b.seriesResistance) {
      previous = a.volts;
      a.seriesResistance = b.seriesResistance;
      $allocNodes(a);
      maskUndefined(a.volts) !== maskUndefined(previous) && arraycopy(previous, 0, a.volts, 0, $wnd.Math.min(previous.length, a.volts.length));
    }
  }
  if (instanceOf(old, 116)) {
    a = castTo(old, 116);
    b = castTo(fresh, 116);
    a.maxNegativeVoltage = b.maxNegativeVoltage;
  }
  if (instanceOf(old, 20)) {
    a = castTo(old, 20);
    b = castTo(fresh, 20);
    a.waveform = b.waveform;
    a.frequency = b.frequency;
    a.maxVoltage = b.maxVoltage;
    a.bias = b.bias;
    a.phaseShift = b.phaseShift;
    a.dutyCycle = b.dutyCycle;
    a.riseTime = b.riseTime;
  }
  if (instanceOf(old, 47)) {
    a = castTo(old, 47);
    b = castTo(fresh, 47);
    a.sliderText = b.sliderText;
  }
  if (instanceOf(old, 50)) {
    a = castTo(old, 50);
    b = castTo(fresh, 50);
    a.currentValue = b.currentValue;
    a.maxVoltage = b.maxVoltage;
  }
  if (instanceOf(old, 57)) {
    a = castTo(old, 57);
    b = castTo(fresh, 57);
    a.position = b.position;
    a.maxResistance = b.maxResistance;
    a.sliderText = b.sliderText;
  }
  if (instanceOf(old, 23)) {
    a = castTo(old, 23);
    b = castTo(fresh, 23);
    a.position = b.position;
    a.resistance = b.resistance;
    a.momentary = b.momentary;
    a.label_0 = b.label_0;
    if (instanceOf(a, 45)) {
      castTo(a, 45).throwCount = castTo(b, 45).throwCount;
      castTo(a, 45).link_0 = castTo(b, 45).link_0;
    }
    instanceOf(a, 107) && (castTo(a, 107).poleCount = castTo(b, 107).poleCount);
    instanceOf(a, 77) && (castTo(a, 77).link_0 = castTo(b, 77).link_0);
    $allocNodes(a);
  }
  if (instanceOf(old, 59)) {
    a = castTo(old, 59);
    b = castTo(fresh, 59);
    a.hiV = b.hiV;
    a.loV = b.loV;
  }
  if (instanceOf(old, 120)) {
    a = castTo(old, 120);
    b = castTo(fresh, 120);
    a.threshold = b.threshold;
  }
  if (instanceOf(old, 78)) {
    a = castTo(old, 78);
    b = castTo(fresh, 78);
    a.maxOut = b.maxOut;
    a.minOut = b.minOut;
    a.gain = b.gain;
    a.gbw = b.gbw;
  }
  if (instanceOf(old, 56)) {
    a = castTo(old, 56);
    b = castTo(fresh, 56);
    a.r_on = b.r_on;
    a.r_off = b.r_off;
    a.threshold = b.threshold;
  }
  if (instanceOf(old, 21)) {
    a = castTo(old, 21);
    b = castTo(fresh, 21);
    a.beta_0 = b.beta_0;
    a.modelName = b.modelName;
  }
  if (instanceOf(old, 46)) {
    a = castTo(old, 46);
    b = castTo(fresh, 46);
    a.vt = b.vt;
    a.beta_0 = b.beta_0;
    globalFlags = globalFlags;
    $allocNodes(a);
  }
  if (instanceOf(old, 38)) {
    a = castTo(old, 38);
    b = castTo(fresh, 38);
    a.highVoltage = b.highVoltage;
    a.propagationDelay = b.propagationDelay;
    if (a.inputCount != b.inputCount) {
      a.inputCount = b.inputCount;
      $allocNodes(a);
      $setupVolts(a);
    }
  }
  if (instanceOf(old, 119)) {
    a = castTo(old, 119);
    b = castTo(fresh, 119);
    a.slewRate = b.slewRate;
    a.highVoltage = b.highVoltage;
  }
  if (instanceOf(old, 10)) {
    a = castTo(old, 10);
    b = castTo(fresh, 10);
    a.highVoltage = b.highVoltage;
  }
  configure_4(old, fresh);
  instanceOf(old, 81) && configure_10(castTo(old, 81), castTo(fresh, 81));
  instanceOf(old, 115) && (castTo(old, 115).gain = castTo(fresh, 115).gain);
  instanceOf(old, 33) && configure_2(castTo(old, 33), castTo(fresh, 33));
  if (instanceOf(old, 145)) {
    timer = castTo(old, 145);
    previousVoltages = timer.volts;
    $allocNodes(timer);
    maskUndefined(timer.volts) !== maskUndefined(previousVoltages) && arraycopy(previousVoltages, 0, timer.volts, 0, $wnd.Math.min(previousVoltages.length, timer.volts.length));
  }
  (instanceOf(old, 152) || instanceOf(old, 70) || instanceOf(old, 110)) && configure_3(castTo(old, 10), castTo(fresh, 10));
  if (instanceOf(old, 117)) {
    a = castTo(old, 117);
    b = castTo(fresh, 117);
    a.inductance = b.inductance;
    a.ratio = b.ratio;
    a.couplingCoef = b.couplingCoef;
    a.saturationCurrent = b.saturationCurrent;
  }
  if (instanceOf(old, 121)) {
    a = castTo(old, 121);
    b = castTo(fresh, 121);
    a.inductance = b.inductance;
    a.ratio = b.ratio;
    a.couplingCoef = b.couplingCoef;
  }
  if (instanceOf(old, 75)) {
    a = castTo(old, 75);
    b = castTo(fresh, 75);
    a.inductance = b.inductance;
    a.couplingCoef = b.couplingCoef;
    a.description = b.description;
  }
  if (instanceOf(old, 82)) {
    a = castTo(old, 82);
    b = castTo(fresh, 82);
    a.nom_pow = b.nom_pow;
    a.nom_v = b.nom_v;
    a.warmTime = b.warmTime;
    a.coolTime = b.coolTime;
  }
  if (instanceOf(old, 64)) {
    a = castTo(old, 64);
    b = castTo(fresh, 64);
    a.resistance = b.resistance;
    a.inductance = b.inductance;
    a.K = b.K;
    a.Kb = b.Kb;
    a.J = b.J;
    a.b = b.b;
    a.gearRatio = b.gearRatio;
    a.tau = b.tau;
  }
  if (instanceOf(old, 88)) {
    a = castTo(old, 88);
    b = castTo(fresh, 88);
    a.Rs = b.Rs;
    a.Rr = b.Rr;
    a.Ls = b.Ls;
    a.Lr = b.Lr;
    a.Lm = b.Lm;
    a.b = b.b;
    a.J = b.J;
  }
  if (instanceOf(old, 83)) {
    a = castTo(old, 83);
    b = castTo(fresh, 83);
    a.meter = b.meter;
    a.resistance = b.resistance;
  }
  if (instanceOf(old, 84)) {
    a = castTo(old, 84);
    b = castTo(fresh, 84);
    a.meter = b.meter;
    a.label_0 = b.label_0;
  }
  if (instanceOf(old, 85)) {
    a = castTo(old, 85);
    b = castTo(fresh, 85);
    a.meter = b.meter;
  }
  if (instanceOf(old, 86)) {
    a = castTo(old, 86);
    b = castTo(fresh, 86);
    a.meter = b.meter;
  }
  instanceOf(old, 87) && configure_5(castTo(old, 87), castTo(fresh, 87));
  instanceOf(old, 91) && configure_7(castTo(old, 91), castTo(fresh, 91));
  instanceOf(old, 92) && configure_6(castTo(old, 92), castTo(fresh, 92));
  if (instanceOf(old, 68)) {
    a = castTo(old, 68);
    b = castTo(fresh, 68);
    a.threshold = b.threshold;
    a.lookupText = b.lookupText;
    if (a.busWidth != b.busWidth) {
      a.busWidth = b.busWidth;
      $allocNodes(a);
    }
    $parseEntries(a);
  }
  if (instanceOf(old, 51)) {
    a = castTo(old, 51);
    b = castTo(fresh, 51);
    a.triggerVoltage = b.triggerVoltage;
    a.delay = b.delay;
    a.type_0 = b.type_0;
  }
  if (instanceOf(old, 108)) {
    a = castTo(old, 108);
    b = castTo(fresh, 108);
    a.maxBrightnessCurrent = b.maxBrightnessCurrent;
    a.colorR = b.colorR;
    a.colorG = b.colorG;
    a.colorB = b.colorB;
  }
  if (instanceOf(old, 58)) {
    a = castTo(old, 58);
    b = castTo(fresh, 58);
    a.inductance = b.inductance;
    a.initialCurrent = b.initialCurrent;
    a.saturationCurrent = b.saturationCurrent;
    $setup_2(a.ind, a.inductance, a.current_1, a.flags, a.saturationCurrent);
  }
  if (instanceOf(old, 64)) {
    a = castTo(old, 64);
    $setup_1(a.ind, a.inductance, a.coilCurrent, 2);
    $setup_1(a.indInertia, a.J, a.inertiaCurrent, 2);
  }
  instanceOf(old, 75) && $parseDescription(castTo(old, 75));
  if (instanceOf(old, 35)) {
    a = castTo(old, 35);
    b = castTo(fresh, 35);
    a.modelName = b.modelName;
    $setup_0(a);
  }
  if (instanceOf(old, 21)) {
    a = castTo(old, 21);
    $setup_3(a);
    a.model.junctionCapBE == 0 && a.model.transitTimeF == 0 && (a.geqBE = a.ceqBE = a.capCurBE = 0);
    a.model.junctionCapBC == 0 && a.model.transitTimeR == 0 && (a.geqBC = a.ceqBC = a.capCurBC = 0);
  }
  if (instanceOf(old, 76)) {
    a = castTo(old, 76);
    b = castTo(fresh, 76);
    if (a.delay != b.delay) {
      a.delay = b.delay;
      $reset_11(a);
    }
    a.imped = b.imped;
  }
  if (instanceOf(old, 54)) {
    a = castTo(old, 54);
    b = castTo(fresh, 54);
    a.dataCount != b.dataCount && a.setDataCount(b.dataCount);
  }
  if (instanceOf(old, 49)) {
    a = castTo(old, 49);
    b = castTo(fresh, 49);
    if (a.duration != b.duration || a.samplingRate != b.samplingRate) {
      a.duration = b.duration;
      a.samplingRate = b.samplingRate;
      a.dataCount = b.dataCount;
      a.data_0 = b.data_0;
      a.sampleStep = b.sampleStep;
      $reset_1(a);
      initialize(a);
    }
  }
}

function configure_2(old, fresh){
  if (old.inputCount != fresh.inputCount) {
    old.inputCount = fresh.inputCount;
    old.setupPins();
  }
  old.expr = fresh.expr;
  old.exprString = fresh.exprString;
}

function construct_1(fields, x_0, y_0, x2, y2, flags){
  var args, c, depth, expression, i, inputCount, parsed, parser, type_0;
  type_0 = fields[0];
  if (!$equals_0(type_0, '212') && !$equals_0(type_0, '213') && !$equals_0(type_0, '214') && !$equals_0(type_0, '215'))
    return null;
  require(fields.length == 8 && flags == 0 && y_0 == 32 && y2 == 32 && x2 - x_0 == 64, 'Invalid controlled-source fields, geometry or flags');
  inputCount = integer_0(fields, 6, 0, 8);
  require(!$equals_0(type_0, '214') && !$equals_0(type_0, '215') || inputCount % 2 == 0, 'Current sensing requires pairs of input terminals');
  expression = decode(fields[7]);
  require(expression.length <= 512 && (new RegExp('^([ -~]*)$')).test(expression), 'Invalid controlled-source expression text');
  depth = 0;
  for (i = 0; i < expression.length; i++) {
    c = (checkCriticalStringElementIndex(i, expression.length) , expression.charCodeAt(i));
    if (c == 40) {
      ++depth;
      require(depth <= 32, 'Controlled-source expression is nested too deeply');
    }
     else 
      c == 41 && --depth;
  }
  parser = new ExprParser(expression);
  parsed = $parseExpression(parser);
  require(parser.err == null, 'Invalid controlled-source expression: ' + parser.err);
  validateExpression(parsed);
  args = new StringTokenizer(inputCount + ' ' + escape_0(expression));
  if ($equals_0(type_0, '212'))
    return new VCVSElm_0(x_0, y_0, x2, y2, flags, args);
  if ($equals_0(type_0, '213'))
    return new VCCSElm_0(x_0, y_0, x2, y2, flags, args);
  if ($equals_0(type_0, '214'))
    return new CCVSElm_0(x_0, y_0, x2, y2, flags, args);
  return new CCCSElm_0(x_0, y_0, x2, y2, flags, args);
}

function validateExpression(expr){
  var child, child$iterator;
  expr.type_0 == 6 && require(finite_0(expr.value_0), 'Non-finite expression constant');
  expr.type_0 == 22 && require(expr.children.arrayList.array.length >= 5 && expr.children.arrayList.array.length % 2 == 1, 'pwl requires an input and at least two coordinate pairs');
  if (expr.children)
    for (child$iterator = new ArrayList$1(expr.children.arrayList); child$iterator.i < child$iterator.this$01.array.length;) {
      child = castTo($next_0(child$iterator), 16);
      validateExpression(child);
    }
}

function configure_3(current, fresh){
  var i, i0, index_0, old, pin, previous, voltages;
  previous = current.pins;
  voltages = copyOf(current.volts, current.volts.length);
  index_0 = new HashMap;
  for (i0 = 0; i0 < previous.length; i0++)
    $putStringValue(index_0, previous[i0].busWidth > 1?previous[i0].text_0 + previous[i0].busZ:previous[i0].text_0, valueOf(i0));
  current.bits = fresh.bits;
  current.bitOrder = fresh.bitOrder;
  if (instanceOf(current, 70)) {
    castTo(current, 70).invertreset = castTo(fresh, 70).invertreset;
    castTo(current, 70).modulus = castTo(fresh, 70).modulus;
  }
   else 
    instanceOf(current, 110) && (castTo(current, 110).modulus = castTo(fresh, 110).modulus);
  current.setupPins();
  $allocNodes(current);
  for (i = 0; i < current.pins.length; i++) {
    pin = current.pins[i];
    old = castTo($getStringValue(index_0, pin.busWidth > 1?pin.text_0 + pin.busZ:pin.text_0), 18);
    pin.value_0 = !!old && previous[old.value_0].value_0;
    current.volts[i] = !old?0:voltages[old.value_0];
  }
}

function construct_2(fields, x_0, y_0, x2, y2, flags){
  var args, binary, bits, counter, custom, end, first, highVoltage, i, i0, i1, mask, modulus, ring, value_0, values;
  ring = $equals_0(fields[0], '163');
  binary = $equals_0(fields[0], '164');
  if (!ring && !binary && !$equals_0(fields[0], '421'))
    return null;
  mask = $intern_17 | (ring?6:binary?12:$intern_44);
  require(fields.length >= 7, 'Unsupported type or field count: ' + fields[0]);
  require((flags & ~mask) == 0, 'Unsupported chip flags');
  bits = __parseAndValidateInt(fields[6], 10);
  require(bits >= (binary?3:2) && bits <= 30, 'Invalid chip size, geometry or logic voltage');
  custom = (flags & $intern_17) != 0;
  first = custom?8:7;
  end = first + bits;
  require(fields.length == end + (ring?0:binary?2:1) && y_0 == y2 && x2 - x_0 == 64, 'Invalid chip size, geometry or logic voltage');
  highVoltage = custom?number_0(fields, 7):5;
  require(highVoltage > 0, 'Invalid chip size, geometry or logic voltage');
  for (i0 = first; i0 < end; i0++) {
    value_0 = number_0(fields, i0);
    require(value_0 == 0 || value_0 == highVoltage, 'Invalid stored chip output');
  }
  binary && require($equals_0(fields[end], 'true') || $equals_0(fields[end], 'false'), 'Invalid counter reset polarity or modulus');
  if (!ring) {
    modulus = __parseAndValidateInt(fields[fields.length - 1], 10);
    require(modulus >= 0 && modulus <= 1 << bits, 'Invalid counter reset polarity or modulus');
  }
  values = new StringBuilder;
  for (i1 = 6; i1 < fields.length; i1++)
    $append((values.string += '' + fields[i1] , values));
  args = new StringTokenizer(values.string);
  if (ring)
    return new RingCounterElm_0(x_0, y_0, x2, y2, flags, args);
  if (binary)
    return new CounterElm(x_0, y_0, x2, y2, flags, args);
  counter = new Counter2Elm(x_0, y_0, x2, y2, flags & -16385, args);
  if ((flags & $intern_44) != 0) {
    counter.bitOrder = 2;
    $setupPins_3(counter);
    $allocNodes(counter);
    for (i = 0; i < bits; i++) {
      counter.volts[i] = number_0(fields, first + i);
      counter.pins[i].value_0 = counter.volts[i] != 0;
    }
  }
  counter.pins[counter.clr].value_0 = true;
  counter.volts[counter.clr] = highVoltage;
  return counter;
}

function construct_3(f, x_0, y_0, x2, y2, flags){
  var args, bv, color_0, custom, end, i, led, model, n, name_0, rs, sc, tokens, type_0;
  type_0 = f[0];
  if (!($equals_0(type_0, 'd') || $equals_0(type_0, 'z') || $equals_0(type_0, '162')) || flags != 2)
    return null;
  led = $equals_0(type_0, '162');
  require(f.length >= 7, 'Missing diode model');
  custom = $equals_0(f[6], 'custom');
  end = custom?11:7;
  require(f.length == end + (led?4:0), 'Invalid diode field count');
  name_0 = f[6];
  createModelMap();
  if (custom) {
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 9]));
    sc = number_0(f, 7);
    rs = number_0(f, 8);
    n = number_0(f, 9);
    bv = number_0(f, 10);
    require(rs >= 0 && bv >= 0 && (rs == 0 || !isNaN(1 / rs) && !(!isNaN(1 / rs) && !isFinite(1 / rs))) && !isNaN(1 / (n * $intern_39)) && !(!isNaN(1 / (n * $intern_39)) && !isFinite(1 / (n * $intern_39))) && finite_0($wnd.Math.log(1 / sc + 1) * n * $intern_39), 'Invalid custom diode model');
    name_0 = '~react-diode:' + f[7] + ':' + f[8] + ':' + f[9] + ':' + f[10];
    model = new DiodeModel_0(sc, rs, n, bv);
    model.name_0 = name_0;
    $putStringValue(modelMap_0, name_0, model);
  }
   else {
    model = castTo($getStringValue(modelMap_0, name_0), 24);
    require(!!model && model.builtIn && !model.internal, 'Unknown diode model');
  }
  require(!$equals_0(type_0, 'z') || model.breakdownVoltage > 0, 'Zener requires breakdown voltage');
  args = name_0;
  if (led) {
    for (i = end; i < end + 3; i++) {
      color_0 = number_0(f, i);
      require(color_0 >= 0 && color_0 <= 1, 'Invalid LED color');
      args += ' ' + f[i];
    }
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [end + 3]));
    args += ' ' + f[end + 3];
  }
  tokens = new StringTokenizer(args);
  return led?new LEDElm(x_0, y_0, x2, y2, 2, tokens):$equals_0(type_0, 'z')?new ZenerElm(x_0, y_0, x2, y2, 2, tokens):new DiodeElm_0(x_0, y_0, x2, y2, 2, tokens);
}

function configure_4(old, fresh){
  var current, next;
  if (instanceOf(old, 142)) {
    current = castTo(old, 142);
    next = castTo(fresh, 142);
    current.selectBitCount = next.selectBitCount;
    current.r_on = next.r_on;
    current.r_off = next.r_off;
    current.threshold = next.threshold;
  }
   else if (instanceOf(old, 141)) {
    current = castTo(old, 141);
    next = castTo(fresh, 141);
    current.selectBitCount = next.selectBitCount;
    current.inputMode = next.inputMode;
    current.dataBusWidth = next.dataBusWidth;
  }
   else if (instanceOf(old, 143))
    castTo(old, 143).selectBitCount = castTo(fresh, 143).selectBitCount;
  else if (instanceOf(old, 144))
    castTo(old, 144).segmentType = castTo(fresh, 144).segmentType;
  else if (instanceOf(old, 168) || instanceOf(old, 169))
    castTo(old, 10).bits = castTo(fresh, 10).bits;
  else 
    return;
  castTo(old, 10).setupPins();
}

function construct_4(fields, x_0, y_0, x2, y2, flags){
  var adc, analog, args, bits, custom, dac, decoder, demux, expected, i, i0, i1, initial, length_0, mask, maximum, minimum, mono, mux, muxMode, part, phase, piso, resistance, retrigger, sequence, shift_0, sipo, type_0, value_0, values, vco, words;
  type_0 = fields[0];
  mux = $equals_0(type_0, '184');
  demux = $equals_0(type_0, '185');
  adc = $equals_0(type_0, '167');
  dac = $equals_0(type_0, '166');
  decoder = $equals_0(type_0, '197');
  phase = $equals_0(type_0, '161');
  vco = $equals_0(type_0, '158');
  mono = $equals_0(type_0, '194');
  analog = $equals_0(type_0, '432');
  sipo = $equals_0(type_0, '189');
  piso = $equals_0(type_0, '186');
  sequence = $equals_0(type_0, '188');
  shift_0 = sipo || piso;
  if (!(mux || demux || adc || dac || decoder || phase || vco || mono || analog || shift_0 || sequence))
    return null;
  custom = (flags & $intern_17) != 0;
  mask = (analog?0:$intern_17) | (mux?14:decoder?6:piso?2:sequence?14:0);
  require((flags & ~mask) == 0 && y_0 == y2 && x2 - x_0 == 64, 'Invalid discrete chip flags or geometry');
  expected = 6 + (custom?1:0) + (phase || vco?0:analog?4:mono || shift_0?2:1);
  words = 0;
  if (sequence) {
    require(fields.length >= expected && (flags & 2) != 0, 'Invalid sequence header');
    length_0 = __parseAndValidateInt(fields[expected - 1], 10);
    require(length_0 >= 0 && length_0 <= 4096, 'Invalid sequence length');
    words = (length_0 + 31) / 32 | 0;
  }
  muxMode = mux && fields.length == expected + 2;
  require(muxMode || fields.length == expected + words, 'Invalid discrete chip field count');
  for (i0 = expected; i0 < fields.length; i0++)
    __parseAndValidateInt(fields[i0], 10);
  custom && require(number_0(fields, adc || dac || shift_0?7:6) > 0, 'Logic voltage must be positive');
  if (analog) {
    for (i1 = 7; i1 <= 8; i1++) {
      resistance = number_0(fields, i1);
      require(resistance > 0 && !(!isNaN(1 / resistance) && !isFinite(1 / resistance)), 'Analog multiplexer resistance must be positive');
    }
    number_0(fields, 9);
  }
  if (mono) {
    retrigger = fields[expected - 2];
    require($equals_0(retrigger, 'true') || $equals_0(retrigger, 'false'), 'Invalid monostable retrigger setting');
    require(number_0(fields, expected - 1) > 0, 'Pulse period must be positive');
  }
  if (shift_0) {
    bits = __parseAndValidateInt(fields[6], 10);
    initial = __parseAndValidateInt(fields[expected - 1], 10);
    require(bits >= 1 && bits <= 30 && initial >= 0 && initial < 1 << bits, 'Invalid shift register width or initial value');
  }
  if (!(phase || vco || mono || sequence || shift_0)) {
    value_0 = __parseAndValidateInt(fields[adc || dac || analog?6:expected - 1], 10);
    minimum = decoder?0:adc || dac?2:1;
    maximum = decoder?2:adc || dac?30:6;
    require(value_0 >= minimum && value_0 <= maximum, 'Invalid chip width or segment mode');
  }
  values = new StringBuilder;
  for (i = 6; i < fields.length; i++)
    $append((values.string += '' + fields[i] , values));
  args = new StringTokenizer(values.string);
  if (sipo)
    return new SipoShiftElm(x_0, y_0, x2, y2, flags, args);
  if (piso)
    return new PisoShiftElm(x_0, y_0, x2, y2, flags, args);
  if (sequence)
    return new SeqGenElm(x_0, y_0, x2, y2, flags, args);
  if (analog)
    return new AnalogMuxElm(x_0, y_0, x2, y2, flags, args);
  if (vco)
    return new VCOElm(x_0, y_0, x2, y2, flags, args);
  if (mono)
    return new MonostableElm(x_0, y_0, x2, y2, flags, args);
  if (mux) {
    part = new MultiplexerElm(x_0, y_0, x2, y2, flags, args);
    if (muxMode) {
      part.inputMode = integer_0(fields, expected, 1, 2);
      part.dataBusWidth = integer_0(fields, expected + 1, 2, 32);
      require(part.inputMode != 1 || part.selectBitCount <= 5, 'Bit selector requires at most 32 bits');
      $setupPins_10(part);
    }
    return part;
  }
  if (demux)
    return new DeMultiplexerElm(x_0, y_0, x2, y2, flags, args);
  if (adc)
    return new ADCElm(x_0, y_0, x2, y2, flags, args);
  if (dac)
    return new DACElm(x_0, y_0, x2, y2, flags, args);
  if (decoder)
    return new SevenSegDecoderElm(x_0, y_0, x2, y2, flags, args);
  return new PhaseCompElm(x_0, y_0, x2, y2, flags, args);
}

function configure_5(current, fresh){
  current.displayMode = fresh.displayMode;
  if (current.bitCount != fresh.bitCount) {
    current.bitCount = fresh.bitCount;
    $setupPins_6(current);
  }
}

function configure_6(current, fresh){
  if (current.sizeX == fresh.sizeX && current.sizeY == fresh.sizeY)
    return;
  current.diodes = null;
  current.sizeX = fresh.sizeX;
  current.sizeY = fresh.sizeY;
  $allocNodes(current);
  $setupPins_8(current);
}

function configure_7(current, fresh){
  if (current.baseSegmentCount == fresh.baseSegmentCount && current.extraSegment == fresh.extraSegment && current.diodeDirection == fresh.diodeDirection)
    return;
  current.diodes = null;
  current.baseSegmentCount = fresh.baseSegmentCount;
  current.extraSegment = fresh.extraSegment;
  current.diodeDirection = fresh.diodeDirection;
  $setPinCount(current);
}

function construct_5(fields, x_0, y_0, x2, y2, flags){
  var args, customVoltage, decimal, first, i, matrix, segments, type_0, values;
  type_0 = fields[0];
  decimal = $equals_0(type_0, '419');
  matrix = $equals_0(type_0, '405');
  if (!decimal && !matrix && !$equals_0(type_0, '157'))
    return null;
  customVoltage = (flags & $intern_17) != 0;
  first = customVoltage?7:6;
  require((flags == 0 || !matrix && flags == $intern_17) && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid display flags or geometry');
  require(fields.length == first + (decimal || matrix?2:3), 'Invalid display field count');
  customVoltage && require(number_0(fields, 6) > 0, 'Invalid display logic voltage');
  if (decimal) {
    integer_0(fields, first, 1, 16);
    integer_0(fields, first + 1, 0, 2);
  }
   else if (matrix) {
    integer_0(fields, first, 2, 16);
    integer_0(fields, first + 1, 2, 16);
  }
   else {
    segments = __parseAndValidateInt(fields[first], 10);
    require(segments == 7 || segments == 14 || segments == 16, 'Invalid segment count');
    integer_0(fields, first + 1, 0, 2);
    integer_0(fields, first + 2, -1, 1);
  }
  values = new StringBuilder;
  for (i = 6; i < fields.length; i++)
    $append((values.string += '' + fields[i] , values));
  args = new StringTokenizer(values.string);
  if (decimal)
    return new DecimalDisplayElm(x_0, y_0, x2, y2, flags, args);
  if (matrix)
    return new LEDArrayElm(x_0, y_0, x2, y2, flags, args);
  return new SevenSegElm(x_0, y_0, x2, y2, flags, args);
}

function segmentLevels(display){
  var fraction, i, levels, pin;
  levels = initUnidimensionalArray(D_classLit, $intern_11, 5, display.segmentCount, 15, 1);
  for (i = 0; i < levels.length; i++) {
    pin = display.pins[i];
    if (display.diodeDirection == 0)
      levels[i] = pin.value_0?1:$intern_45;
    else {
      fraction = -display.diodeDirection * pin.current_0 / $intern_32;
      levels[i] = fraction > 0?$wnd.Math.max($intern_45, $wnd.Math.min(1, 1 + 0.2 * $wnd.Math.log(fraction))):$intern_45;
    }
  }
  return levels;
}

function $appendElement(result, id_0, type_0, current, volts){
  result.elements.push({id:id_0, type:type_0, current:current, voltages:Array.prototype.slice.call(volts)});
}

function $appendMeasurements(result, id_0, values){
  Object.keys(values).length && (result.elements[id_0].measurements = values);
}

function $checkStopped(this$static){
  if (this$static.app.stopMessage != null)
    throw toJs(new IllegalStateException(this$static.app.stopMessage));
}

function $configureTimeStep(this$static, max_0, min_0, reset_0){
  this$static.app.sim.maxTimeStep = max_0;
  this$static.app.sim.minTimeStep = min_0 == 0?max_0:min_0;
  this$static.app.sim.adjustTimeStep = min_0 != 0;
  if (reset_0 || min_0 == 0) {
    this$static.app.sim.timeStep_0 = max_0;
    this$static.app.sim.boundedGoodIterations = 100;
  }
}

function $hasStopTrigger(this$static){
  var elm, elm$iterator;
  for (elm$iterator = new ArrayList$1(this$static.app.elmList.arrayList); elm$iterator.i < elm$iterator.this$01.array.length;) {
    elm = castTo($next_0(elm$iterator), 4);
    if (instanceOf(elm, 51))
      return true;
  }
  return false;
}

function $lambda$0(this$static, sample_1, hasTrigger_2, rail_3, completed_4, count_5, fromVoltage_6, targetVoltage_8, time_7, timeStep_8){
  sample_1(time_7, timeStep_8);
  if (hasTrigger_2 && stopRequested(this$static.app.elmList))
    return false;
  !!rail_3 && ++completed_4[0] < count_5 && (rail_3.frequency = rampVoltage(fromVoltage_6, targetVoltage_8, completed_4[0] + 1, count_5));
  return true;
}

function $load(this$static, text_0, timeStep, minTimeStep){
  var element, element$iterator, element$iterator0, elements;
  elements = $parse(text_0, timeStep);
  this$static.app.elmList = elements;
  $resetTime(this$static.app.sim);
  this$static.app.sim.matrices = null;
  $configureTimeStep(this$static, timeStep, minTimeStep, true);
  for (element$iterator0 = new ArrayList$1(elements.arrayList); element$iterator0.i < element$iterator0.this$01.array.length;) {
    element = castTo($next_0(element$iterator0), 4);
    instanceOf(element, 76) && element.reset_0();
  }
  for (element$iterator = new ArrayList$1(elements.arrayList); element$iterator.i < element$iterator.this$01.array.length;) {
    element = castTo($next_0(element$iterator), 4);
    instanceOf(element, 60) && (castTo(element, 60).lasttime = sim.t);
    initialize(element);
  }
  this$static.app.sim.lastIterTime = 0;
  $analyzeCircuit(this$static.app.sim);
  $preStampAndStampCircuit(this$static.app.sim);
  this$static.loadedText = text_0;
  this$static.loadedTimeStep = timeStep;
  this$static.loadedMinTimeStep = minTimeStep;
  $checkStopped(this$static);
}

function $newSnapshot(time, timeStep, error, editorFree){
  return {time:time, timeStep:timeStep, error:error, editorFree:editorFree, elements:[]};
}

function $onModuleLoad(this$static){
  localizationMap = new HashMap;
  this$static.app = new CirSim;
  this$static.app.gridSize = 16;
  this$static.app.gridMask = ~(this$static.app.gridSize - 1);
  this$static.app.gridRound = (this$static.app.gridSize / 2 | 0) - 1;
  this$static.app.random = new Random;
  this$static.app.elmList = new Vector;
  initSimulationClass(this$static.app, this$static.app.sim);
  dumpTypeMap = new HashMap;
  $put(dumpTypeMap, valueOf(114), 'ResistorElm');
  $put(dumpTypeMap, valueOf(99), 'CapacitorElm');
  $put(dumpTypeMap, valueOf(108), 'InductorElm');
  $put(dumpTypeMap, valueOf(116), 'TransistorElm');
  $put(dumpTypeMap, valueOf(100), 'DiodeElm');
  $put(dumpTypeMap, valueOf(97), 'OpAmpElm');
  $put(dumpTypeMap, valueOf(105), 'CurrentElm');
  $put(dumpTypeMap, valueOf(118), 'VoltageElm');
  $put(dumpTypeMap, valueOf(82), 'RailElm');
  $put(dumpTypeMap, valueOf(103), 'GroundElm');
  $put(dumpTypeMap, valueOf(159), 'AnalogSwitchElm');
  $put(dumpTypeMap, valueOf(212), 'VCVSElm');
  $put(dumpTypeMap, valueOf(213), 'VCCSElm');
  $put(dumpTypeMap, valueOf(214), 'CCVSElm');
  $put(dumpTypeMap, valueOf(215), 'CCCSElm');
  $publish(this$static);
}

function $parse(text_0, timeStep){
  var a, a$index, a$max, adder, analog, analogPart, b, b$index, b$max, base, block, capacitor, capacitorSeries, chip, chipFlags, controlled, conveyor, countOk, counter, delay, det, determinant, diodeModel, discrete, display, displayChip, e, elements, elm, esr, expected, extraVoltage, fet, fields, flags, flipFlopFlags, gate, half, hv, i, i0, i1, impedance, k, l, l2, line, lines, memory, mutual, n, nextChip, nextChipFlags, output, parameters, passive, passiveModel, pos, product, q, qn, ratio, relay, relayPart, saturation, scale, secondarySaturation, semiconductor, signal, source, state, steps, switchModel, ternary, timer, tokens, transistorModel, turn, turn$index, turn$max, turns, type_0, value_0, voltage, winding, windingIndex, windings, x1, x2, y1, y2;
  if (text_0 == null || !(!isNaN(timeStep) && !(!isNaN(timeStep) && !isFinite(timeStep))) || timeStep <= 0)
    throw toJs(new IllegalArgumentException_0('Circuit text and a positive finite timestep are required'));
  elements = new Vector;
  lines = $split(text_0, '\\r?\\n', 0);
  for (line = 0; line < lines.length; line++) {
    value_0 = $trim(lines[line]);
    if (value_0.length == 0)
      continue;
    try {
      fields = $split(value_0, '\\s+', 0);
      if (fields.length < 6)
        throw toJs(new IllegalArgumentException_0('Expected type, endpoints, and flags'));
      type_0 = fields[0];
      x1 = __parseAndValidateInt(fields[1], 10);
      y1 = __parseAndValidateInt(fields[2], 10);
      x2 = __parseAndValidateInt(fields[3], 10);
      y2 = __parseAndValidateInt(fields[4], 10);
      flags = __parseAndValidateInt(fields[5], 10);
      if (x1 == x2 && y1 == y2)
        throw toJs(new IllegalArgumentException_0('Zero-length elements are unsupported'));
      memory = construct_7(fields, x1, y1, x2, y2, flags);
      if (memory) {
        $setPoints_0(memory);
        $add(elements.arrayList, memory);
        continue;
      }
      analogPart = construct(fields, x1, y1, x2, y2, flags);
      if (analogPart) {
        analogPart.setPoints();
        $add(elements.arrayList, analogPart);
        continue;
      }
      relayPart = construct_6(fields, x1, y1, x2, y2, flags, timeStep);
      if (relayPart) {
        relayPart.setPoints();
        $add(elements.arrayList, relayPart);
        continue;
      }
      block = construct_0(fields, x1, y1, x2, y2, flags, timeStep);
      if (block) {
        block.setPoints();
        $add(elements.arrayList, block);
        continue;
      }
      switchModel = construct_13(fields, x1, y1, x2, y2, flags);
      if (switchModel) {
        switchModel.setPoints();
        $add(elements.arrayList, switchModel);
        continue;
      }
      transistorModel = construct_14(fields, x1, y1, x2, y2, flags);
      if (transistorModel) {
        $setPoints_12(transistorModel);
        $add(elements.arrayList, transistorModel);
        continue;
      }
      diodeModel = construct_3(fields, x1, y1, x2, y2, flags);
      if (diodeModel) {
        diodeModel.setPoints();
        $add(elements.arrayList, diodeModel);
        continue;
      }
      signal = construct_12(fields, x1, y1, x2, y2, flags, timeStep);
      if (signal) {
        signal.setPoints();
        $add(elements.arrayList, signal);
        continue;
      }
      passiveModel = construct_9(fields, x1, y1, x2, y2, flags, timeStep);
      if (passiveModel) {
        passiveModel.setPoints();
        $add(elements.arrayList, passiveModel);
        continue;
      }
      semiconductor = construct_11(fields, x1, y1, x2, y2, flags, timeStep);
      if (semiconductor) {
        semiconductor.setPoints();
        $add(elements.arrayList, semiconductor);
        continue;
      }
      displayChip = construct_5(fields, x1, y1, x2, y2, flags);
      if (displayChip) {
        $setPoints_0(displayChip);
        $add(elements.arrayList, displayChip);
        continue;
      }
      output = construct_8(fields, timeStep);
      if (output) {
        output.setPoints();
        $add(elements.arrayList, output);
        continue;
      }
      controlled = construct_1(fields, x1, y1, x2, y2, flags);
      if (controlled) {
        $setPoints_0(controlled);
        $add(elements.arrayList, controlled);
        continue;
      }
      counter = construct_2(fields, x1, y1, x2, y2, flags);
      if (counter) {
        $setPoints_0(counter);
        $add(elements.arrayList, counter);
        continue;
      }
      discrete = construct_4(fields, x1, y1, x2, y2, flags);
      if (discrete) {
        $setPoints_0(discrete);
        $add(elements.arrayList, discrete);
        continue;
      }
      if ($equals_0(type_0, '178')) {
        relay = construct_10(fields, x1, y1, x2, y2, flags, timeStep);
        $setPoints_15(relay);
        $add(elements.arrayList, relay);
        continue;
      }
      if ($equals_0(type_0, '179')) {
        if (fields.length != 7 || flags != 0 || y1 != 32 || y2 != 32 || x2 - x1 != 64 || !finite(__parseAndValidateDouble(fields[6])))
          throw toJs(new IllegalArgumentException_0('Invalid current conveyor flags, geometry or gain'));
        conveyor = new CC2Elm(x1, 32, x2, 32, 0, new StringTokenizer(fields[6]));
        $setPoints_0(conveyor);
        $add(elements.arrayList, conveyor);
        continue;
      }
      if ($equals_0(type_0, '165')) {
        if (fields.length != 7 || (flags & -7) != 0 || y1 != 32 || y2 != 32 || x2 - x1 != 64 || !finite(__parseAndValidateDouble(fields[6])))
          throw toJs(new IllegalArgumentException_0('Invalid 555 timer flags, geometry or initial output'));
        timer = new TimerElm(x1, 32, x2, 32, flags, new StringTokenizer(fields[6]));
        $setPoints_0(timer);
        $add(elements.arrayList, timer);
        continue;
      }
      voltage = $equals_0(type_0, 'v') || $equals_0(type_0, 'R');
      analog = $equals_0(type_0, '159') || $equals_0(type_0, '160');
      capacitor = $equals_0(type_0, 'c') || $equals_0(type_0, '209');
      capacitorSeries = capacitor && (flags & 4) != 0 && fields.length == ($equals_0(type_0, '209')?11:10);
      gate = $equals_0(type_0, '150') || $equals_0(type_0, '151') || $equals_0(type_0, '152') || $equals_0(type_0, '153') || $equals_0(type_0, '154') || $equals_0(type_0, '431');
      fet = $equals_0(type_0, 'f') || $equals_0(type_0, 'j');
      display = $equals_0(type_0, 'O') || $equals_0(type_0, 'L') || $equals_0(type_0, 'M');
      chip = $equals_0(type_0, '155') || $equals_0(type_0, '156') || $equals_0(type_0, '193');
      expected = analog?9:$equals_0(type_0, '209')?capacitorSeries?11:10:$equals_0(type_0, 'T')?12:$equals_0(type_0, 'S')?10:$equals_0(type_0, '429')?9:$equals_0(type_0, '162')?11:$equals_0(type_0, 'z')?8:gate?10:$equals_0(type_0, 't')?10:fet || $equals_0(type_0, 'I')?8:$equals_0(type_0, 'r')?7:$equals_0(type_0, 'c')?capacitorSeries?10:9:$equals_0(type_0, '174')?9:$equals_0(type_0, 'i')?8:$equals_0(type_0, 'l')?10:$equals_0(type_0, 's')?8:voltage || $equals_0(type_0, 'a')?12:$equals_0(type_0, 'w') || $equals_0(type_0, 'g') || $equals_0(type_0, 'd')?6:-1;
      passive = $equals_0(type_0, '169') || $equals_0(type_0, '406') || $equals_0(type_0, '171') || $equals_0(type_0, '416');
      nextChip = $equals_0(type_0, '168') || $equals_0(type_0, '195') || $equals_0(type_0, '196');
      extraVoltage = (flags & $intern_17) != 0?1:0;
      countOk = passive?fields.length == ($equals_0(type_0, '169')?12:$equals_0(type_0, '406')?13:$equals_0(type_0, '171')?10:9):nextChip?fields.length == ($equals_0(type_0, '168')?11:$equals_0(type_0, '195')?6:7) + extraVoltage:chip?fields.length == ((flags & $intern_17) != 0?9:8):display?$equals_0(type_0, 'L')?fields.length == 8 || fields.length == 10:fields.length == 6 || fields.length == 7:gate?fields.length == 9 || fields.length == 10:fields.length == expected;
      if (!countOk)
        throw toJs(new IllegalArgumentException_0('Unsupported type or field count: ' + type_0));
      chipFlags = flags & -8193;
      nextChipFlags = $equals_0(type_0, '168')?chipFlags == 2 || chipFlags == 6:$equals_0(type_0, '196')?chipFlags == 2 || chipFlags == 16386:chipFlags == 0;
      if (nextChip && !nextChipFlags)
        throw toJs(new IllegalArgumentException_0('Unsupported chip flags'));
      flipFlopFlags = (flags & ~(8198 | ($equals_0(type_0, '193')?0:8))) == 0;
      if (flags != 0 && !(gate && (flags == 2 || flags == 4 || flags == 6)) && !(passive && ($equals_0(type_0, '169') || $equals_0(type_0, '406')) && flags == 2) && !(nextChip && nextChipFlags) && !(chip && flipFlopFlags) && !(analog && flags >= 0 && flags <= 3) && !(display && flags >= 0 && flags <= ($equals_0(type_0, 'M')?7:3)) && !(($equals_0(type_0, 'S') || $equals_0(type_0, '162') || $equals_0(type_0, 'z')) && flags == 1) && !($equals_0(type_0, 'T') && flags == 2) && !(fet && ($equals_0(type_0, 'f')?flags >= 0 && flags <= 255:flags == 1)) && !(capacitor && (flags & ~(capacitorSeries?6:2)) == 0) && !($equals_0(type_0, 'l') && flags == 2) && !($equals_0(type_0, 'a') && flags == 8) && !(voltage && flags == 4 && $equals_0(fields[6], '5')))
        throw toJs(new IllegalArgumentException_0('Unsupported flags'));
      for (i0 = 6; i0 < fields.length; i0++)
        if (!($equals_0(type_0, '406') && i0 == 8) && !($equals_0(type_0, '416') && i0 == 7) && !(($equals_0(type_0, 's') || $equals_0(type_0, 'S') || $equals_0(type_0, '429')) && i0 == 7) && !($equals_0(type_0, 'L') && i0 == 7) && !($equals_0(type_0, '174') && i0 == 8) && !finite(__parseAndValidateDouble(fields[i0])))
          throw toJs(new IllegalArgumentException_0('Non-finite parameter'));
      if (($equals_0(type_0, 'r') || capacitor || $equals_0(type_0, 'l')) && __parseAndValidateDouble(fields[6]) <= 0)
        throw toJs(new IllegalArgumentException_0('Resistance/capacitance must be positive'));
      if (capacitorSeries) {
        esr = __parseAndValidateDouble(fields[9]);
        if (esr <= 0 || !(!isNaN(1 / esr) && !(!isNaN(1 / esr) && !isFinite(1 / esr))))
          throw toJs(new IllegalArgumentException_0('Capacitor series resistance must be positive and finite'));
      }
      if ($equals_0(type_0, '209') && __parseAndValidateDouble(fields[capacitorSeries?10:9]) < 0)
        throw toJs(new IllegalArgumentException_0('Maximum reverse voltage must be nonnegative'));
      if (passive) {
        if (y1 != 32 || y2 != 32 || x2 - x1 != 64)
          throw toJs(new IllegalArgumentException_0('Invalid passive model geometry'));
        if ($equals_0(type_0, '416') && (__parseAndValidateInt(fields[6], 10) < 0 || __parseAndValidateInt(fields[6], 10) > 3 || !$equals_0(fields[7], 'false') || !$equals_0(fields[8], '0')))
          throw toJs(new IllegalArgumentException_0('Invalid MBB switch state or link'));
        if ($equals_0(type_0, '171')) {
          delay = __parseAndValidateDouble(fields[6]);
          impedance = __parseAndValidateDouble(fields[7]);
          steps = $wnd.Math.floor(delay / timeStep);
          if (delay <= 0 || impedance <= 0 || !(!isNaN(1 / impedance) && !(!isNaN(1 / impedance) && !isFinite(1 / impedance))) || steps < 1 || steps > $intern_46 || !$equals_0(fields[8], '32') || __parseAndValidateDouble(fields[9]) != 0)
            throw toJs(new IllegalArgumentException_0('Invalid transmission line delay, impedance, width or losses'));
        }
        if ($equals_0(type_0, '169')) {
          l = __parseAndValidateDouble(fields[6]);
          ratio = __parseAndValidateDouble(fields[7]);
          k = __parseAndValidateDouble(fields[11]);
          l2 = l * ratio * ratio / 4;
          mutual = k * $wnd.Math.sqrt(l * l2);
          det = l * (l2 + k * l2) - 2 * mutual * mutual;
          if (l <= 0 || ratio <= 0 || k <= 0 || k >= 1 || !(!isNaN(det) && !(!isNaN(det) && !isFinite(det))) || det <= 0 || !(!isNaN(1 / det) && !(!isNaN(1 / det) && !isFinite(1 / det))) || !(!isNaN((l * l2 - mutual * mutual) / (l2 - k * l2)) && !(!isNaN((l * l2 - mutual * mutual) / (l2 - k * l2)) && !isFinite((l * l2 - mutual * mutual) / (l2 - k * l2)))) || __parseAndValidateDouble(fields[8]) != 0 || __parseAndValidateDouble(fields[9]) != 0 || __parseAndValidateDouble(fields[10]) != 0)
            throw toJs(new IllegalArgumentException_0('Invalid tapped transformer parameters'));
        }
        if ($equals_0(type_0, '406')) {
          l = __parseAndValidateDouble(fields[6]);
          k = __parseAndValidateDouble(fields[7]);
          turns = $split(fields[8], '[:,]', -1);
          if (turns.length != 3 || $indexOf_0(fields[8], fromCodePoint(43)) >= 0 || $indexOf_0(fields[8], fromCodePoint(44)) < 0 || $indexOf_0(fields[8], fromCodePoint(58)) < $indexOf_0(fields[8], fromCodePoint(44)) || !$equals_0(fields[9], '3'))
            throw toJs(new IllegalArgumentException_0('Custom transformer requires two primary and one secondary winding'));
          product = 1;
          windings = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
          windingIndex = 0;
          for (turn$index = 0 , turn$max = turns.length; turn$index < turn$max; ++turn$index) {
            turn = turns[turn$index];
            n = __parseAndValidateDouble(turn);
            winding = n * n * l;
            if (!(!isNaN(n) && !(!isNaN(n) && !isFinite(n))) || n == 0 || !(!isNaN(winding) && !(!isNaN(winding) && !isFinite(winding))) || winding <= 0)
              throw toJs(new IllegalArgumentException_0('Invalid winding turns'));
            windings[windingIndex++] = winding;
            product *= winding;
          }
          for (a$index = 0 , a$max = windings.length; a$index < a$max; ++a$index) {
            a = windings[a$index];
            for (b$index = 0 , b$max = windings.length; b$index < b$max; ++b$index) {
              b = windings[b$index];
              if (!(!isNaN(a * b) && !(!isNaN(a * b) && !isFinite(a * b))) || a * b <= 0)
                throw toJs(new IllegalArgumentException_0('Invalid mutual inductance range'));
            }
          }
          det = product * (1 - k) * (1 - k) * (1 + 2 * k);
          if (l <= 0 || k <= 0 || k >= 1 || !(!isNaN(det) && !(!isNaN(det) && !isFinite(det))) || det <= 0 || !(!isNaN(1 / det) && !(!isNaN(1 / det) && !isFinite(1 / det))) || __parseAndValidateDouble(fields[10]) != 0 || __parseAndValidateDouble(fields[11]) != 0 || __parseAndValidateDouble(fields[12]) != 0)
            throw toJs(new IllegalArgumentException_0('Invalid custom transformer parameters'));
        }
      }
      if (nextChip) {
        half = $equals_0(type_0, '195');
        base = half?6:7;
        hv = extraVoltage != 0?__parseAndValidateDouble(fields[base]):5;
        base += extraVoltage;
        if (!half && !$equals_0(fields[6], '4') || hv <= 0 || !(!isNaN(hv) && !(!isNaN(hv) && !isFinite(hv))) || y1 != y2 || x2 - x1 != 64)
          throw toJs(new IllegalArgumentException_0('Invalid chip size, geometry or logic voltage'));
        if ($equals_0(type_0, '168'))
          for (i1 = 0; i1 < 4; i1++) {
            state = __parseAndValidateDouble(fields[base + i1]);
            if (state != 0 && state != hv)
              throw toJs(new IllegalArgumentException_0('Invalid stored chip output'));
          }
      }
      if (chip) {
        base = (flags & $intern_17) != 0?7:6;
        hv = (flags & $intern_17) != 0?__parseAndValidateDouble(fields[6]):5;
        q = __parseAndValidateDouble(fields[base]);
        qn = __parseAndValidateDouble(fields[base + 1]);
        if (!(!isNaN(hv) && !(!isNaN(hv) && !isFinite(hv))) || hv <= 0 || y1 != y2 || x2 - x1 != 64 || !(q == 0 && qn == hv || q == hv && qn == 0))
          throw toJs(new IllegalArgumentException_0('Invalid flip-flop geometry, logic voltage or stored output state'));
      }
      if (analog && (__parseAndValidateDouble(fields[6]) <= 0 || __parseAndValidateDouble(fields[7]) <= 0 || !finite(1 / __parseAndValidateDouble(fields[6])) || !finite(1 / __parseAndValidateDouble(fields[7])) || y1 != y2 || x2 - x1 != 64))
        throw toJs(new IllegalArgumentException_0('Invalid analog switch resistance or geometry'));
      if ($equals_0(type_0, 'S') || $equals_0(type_0, '429')) {
        pos = __parseAndValidateInt(fields[6], 10);
        if (pos < 0 || pos > ($equals_0(type_0, 'S')?2:1) || !$equals_0(fields[7], 'false') || y1 != y2 || x2 - x1 != 64 || ($equals_0(type_0, 'S')?flags != 1 || !$equals_0(fields[8], '0') || !$equals_0(fields[9], '2'):!$equals_0(fields[8], '2')))
          throw toJs(new IllegalArgumentException_0('Invalid multipole switch parameters or geometry'));
      }
      if ($equals_0(type_0, '162') || $equals_0(type_0, 'z')) {
        if (flags != 1 || __parseAndValidateDouble(fields[6]) <= 0 || ($equals_0(type_0, 'z')?__parseAndValidateDouble(fields[7]) <= 0:!$equals_0(fields[7], '1') || !$equals_0(fields[8], '0') || !$equals_0(fields[9], '0') || __parseAndValidateDouble(fields[10]) <= 0))
          throw toJs(new IllegalArgumentException_0('Invalid LED/Zener parameters'));
      }
      if ($equals_0(type_0, 'T')) {
        l = __parseAndValidateDouble(fields[6]);
        ratio = __parseAndValidateDouble(fields[7]);
        k = __parseAndValidateDouble(fields[10]);
        l2 = l * ratio * ratio;
        mutual = k * $wnd.Math.sqrt(l * l2);
        determinant = l * l2 - mutual * mutual;
        saturation = __parseAndValidateDouble(fields[11]);
        secondarySaturation = saturation * ratio;
        if (l <= 0 || ratio <= 0 || k <= 0 || k >= 1 || !(!isNaN(determinant) && !(!isNaN(determinant) && !isFinite(determinant))) || determinant <= 0 || !(!isNaN(1 / determinant) && !(!isNaN(1 / determinant) && !isFinite(1 / determinant))) || __parseAndValidateDouble(fields[8]) != 0 || __parseAndValidateDouble(fields[9]) != 0 || x2 - x1 != 64 || y1 != 32 || y2 != 64)
          throw toJs(new IllegalArgumentException_0('Invalid linear transformer parameters or geometry'));
        if (saturation < 0 || saturation > 0 && (!(!isNaN(1 / saturation) && !(!isNaN(1 / saturation) && !isFinite(1 / saturation))) || !(!isNaN(secondarySaturation) && !(!isNaN(secondarySaturation) && !isFinite(secondarySaturation))) || !(!isNaN(1 / secondarySaturation) && !(!isNaN(1 / secondarySaturation) && !isFinite(1 / secondarySaturation)))))
          throw toJs(new IllegalArgumentException_0('Invalid transformer saturation current'));
      }
      if ((gate || $equals_0(type_0, 't') || fet) && (y1 != y2 || x2 - x1 != 64))
        throw toJs(new IllegalArgumentException_0('Model requires horizontal synthetic geometry'));
      if (gate && (__parseAndValidateInt(fields[6], 10) < 1 || __parseAndValidateInt(fields[6], 10) > 8 || __parseAndValidateDouble(fields[8]) <= 0 || fields.length == 10 && __parseAndValidateDouble(fields[9]) < 0))
        throw toJs(new IllegalArgumentException_0('Invalid gate input count, logic voltage or delay'));
      if ($equals_0(type_0, 'I') && (__parseAndValidateDouble(fields[6]) <= 0 || __parseAndValidateDouble(fields[7]) <= 0))
        throw toJs(new IllegalArgumentException_0('Invalid inverter parameters'));
      if (fet && __parseAndValidateDouble(fields[7]) <= 0)
        throw toJs(new IllegalArgumentException_0('FET beta must be positive'));
      if ($equals_0(type_0, 't') && (!($equals_0(fields[6], '1') || $equals_0(fields[6], '-1')) || __parseAndValidateDouble(fields[9]) <= 0))
        throw toJs(new IllegalArgumentException_0('Invalid bipolar transistor parameters'));
      if ($equals_0(type_0, 'i') && __parseAndValidateDouble(fields[7]) < 0)
        throw toJs(new IllegalArgumentException_0('Current-source compliance must be nonnegative'));
      if ($equals_0(type_0, '174') && (__parseAndValidateDouble(fields[6]) <= 0 || __parseAndValidateDouble(fields[7]) < 0 || __parseAndValidateDouble(fields[7]) > 1 || x2 - x1 != 64 || y1 != 32 || y2 != 0 || !$equals_0(fields[8], 'Resistance')))
        throw toJs(new IllegalArgumentException_0('Invalid potentiometer geometry or parameters'));
      if (voltage && !($equals_0(fields[6], '0') || $equals_0(fields[6], '1') || $equals_0(fields[6], '2') || $equals_0(fields[6], '3') || $equals_0(fields[6], '4') || $equals_0(fields[6], '5')))
        throw toJs(new IllegalArgumentException_0('Unsupported voltage waveform'));
      if (voltage && (__parseAndValidateDouble(fields[11]) <= 0 || __parseAndValidateDouble(fields[11]) >= 1 || $equals_0(fields[6], '5') && flags != 4))
        throw toJs(new IllegalArgumentException_0('Expected duty cycle between 0 and 1; pulse requires duty flag'));
      if (voltage && __parseAndValidateDouble(fields[7]) < 0)
        throw toJs(new IllegalArgumentException_0('Frequency must be nonnegative'));
      if ($equals_0(type_0, 'l')) {
        saturation = __parseAndValidateDouble(fields[9]);
        if (saturation < 0 || saturation > 0 && !(!isNaN(1 / saturation) && !(!isNaN(1 / saturation) && !isFinite(1 / saturation))))
          throw toJs(new IllegalArgumentException_0('Invalid inductor saturation current'));
      }
      if ($equals_0(type_0, 's') && (!($equals_0(fields[6], '0') || $equals_0(fields[6], '1')) || !($equals_0(fields[7], 'false') || $equals_0(fields[7], 'true'))))
        throw toJs(new IllegalArgumentException_0('Switch requires position 0/1 and boolean momentary'));
      if ($equals_0(type_0, 'O') && fields.length == 7) {
        scale = __parseAndValidateInt(fields[6], 10);
        if (scale < 0 || scale > 3)
          throw toJs(new IllegalArgumentException_0('Output scale must be auto, V, mV or uV'));
      }
      if ($equals_0(type_0, 'L')) {
        ternary = (flags & 1) != 0;
        pos = __parseAndValidateInt(fields[6], 10);
        if (pos < 0 || pos > (ternary?2:1) || !$equals_0(fields[7], 'false'))
          throw toJs(new IllegalArgumentException_0('Logic input requires a valid state and momentary=false'));
      }
      if ($equals_0(type_0, 'a') && (flags != 8 || x1 == x2 || y1 != y2 || __parseAndValidateDouble(fields[6]) <= __parseAndValidateDouble(fields[7]) || !finite(__parseAndValidateDouble(fields[6]) - __parseAndValidateDouble(fields[7])) || __parseAndValidateDouble(fields[11]) <= 0))
        throw toJs(new IllegalArgumentException_0('Op-amp requires horizontal geometry, gain flag, ordered limits and positive gain'));
      parameters = '';
      for (i = 6; i < fields.length; i++)
        parameters += fields[i] + ' ';
      tokens = new StringTokenizer(parameters);
      if ($equals_0(type_0, 'r'))
        elm = new ResistorElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '209'))
        elm = new PolarCapacitorElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '159'))
        elm = new AnalogSwitchElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '160'))
        elm = new AnalogSwitch2Elm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'c'))
        elm = new CapacitorElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'v'))
        elm = new VoltageElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'R'))
        elm = new RailElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'i')) {
        source = new CurrentElm_0(x1, y1, x2, y2, flags, tokens);
        source.currentValue = __parseAndValidateDouble(fields[6]);
        elm = source;
      }
       else if ($equals_0(type_0, 'T'))
        elm = new TransformerElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'S'))
        elm = new Switch2Elm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '429'))
        elm = new DPDTSwitchElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '162'))
        elm = new LEDElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'z'))
        elm = new ZenerElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 't'))
        elm = new TransistorElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'f'))
        elm = new MosfetElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'j'))
        elm = new JfetElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '150'))
        elm = new AndGateElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '151'))
        elm = new NandGateElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '152'))
        elm = new OrGateElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '153'))
        elm = new NorGateElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '154'))
        elm = new XorGateElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '431'))
        elm = new XnorGateElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'I'))
        elm = new InverterElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '174'))
        elm = new PotElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'l'))
        elm = new InductorElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'd'))
        elm = new DiodeElm_0(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 's'))
        elm = new SwitchElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'O'))
        elm = new OutputElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'M'))
        elm = new LogicOutputElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, 'L'))
        elm = new LogicInputElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '169'))
        elm = new TappedTransformerElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '406'))
        elm = new CustomTransformerElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '171'))
        elm = new TransLineElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '416'))
        elm = new MBBSwitchElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '168'))
        elm = new LatchElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '195'))
        elm = new HalfAdderElm(x1, y1, x2, y2, flags, tokens);
      else if ($equals_0(type_0, '196')) {
        adder = new FullAdderElm(x1, y1, x2, y2, flags & -16385, tokens);
        if ((flags & $intern_44) != 0) {
          adder.bitOrder = 2;
          $setupPins_7(adder);
        }
        elm = adder;
      }
       else 
        $equals_0(type_0, '155')?(elm = new DFlipFlopElm(x1, y1, x2, y2, flags, tokens)):$equals_0(type_0, '156')?(elm = new JKFlipFlopElm(x1, y1, x2, y2, flags, tokens)):$equals_0(type_0, '193')?(elm = new TFlipFlopElm(x1, y1, x2, y2, flags, tokens)):$equals_0(type_0, 'a')?(elm = new OpAmpElm_0(x1, y1, x2, y2, flags, tokens)):$equals_0(type_0, 'w')?(elm = new WireElm(x1, y1, x2, y2, flags)):(elm = new GroundElm_0(x1, y1, x2, y2, flags, tokens));
      gate && fields.length == 10 && (castTo(elm, 38).propagationDelay = __parseAndValidateDouble(fields[9]));
      elm.setPoints();
      $add(elements.arrayList, elm);
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 13)) {
        e = $e0;
        throw toJs(new IllegalArgumentException_0('Line ' + (line + 1) + ': ' + e.getMessage()));
      }
       else 
        throw toJs($e0);
    }
  }
  if (elements.arrayList.array.length == 0)
    throw toJs(new IllegalArgumentException_0('Circuit must contain elements'));
  return elements;
}

function $publish(this$static){
  var that = this$static;
  function minimumTimestep(min_0, max_0){
    if (min_0 === undefined)
      return 0;
    if (!Number.isFinite(min_0) || min_0 <= 0 || min_0 > max_0)
      throw new Error('Minimum timestep must be positive and no greater than the maximum timestep');
    return min_0;
  }

  $wnd.CircuitEngine = {readCapture:$entry(function(id_0){
    if (!Number.isInteger(id_0))
      throw new Error('Expected integer recorder ID');
    return that.readCapture_0(id_0);
  }
  ), setVariableVoltage:$entry(function(id_0, voltage){
    if (!Number.isInteger(id_0) || typeof voltage !== 'number' || !isFinite(voltage))
      throw new Error('Invalid variable source update');
    that.setVariableVoltage_0(id_0, voltage);
    return that.snapshot_0();
  }
  ), setPotPosition:$entry(function(id_0, position){
    if (!Number.isInteger(id_0) || typeof position !== 'number')
      throw new Error('Invalid potentiometer position update');
    return that.setPotPosition_0(id_0, position);
  }
  ), setSourceFrequency:$entry(function(id_0, frequency){
    if (!Number.isInteger(id_0) || typeof frequency !== 'number')
      throw new Error('Invalid source frequency update');
    return that.setSourceFrequency_0(id_0, frequency);
  }
  ), load:$entry(function(text_0, dt, min_0){
    that.load_1(text_0, dt, minimumTimestep(min_0, dt));
    return that.snapshot_0();
  }
  ), step:$entry(function(count){
    if (!Number.isInteger(count) || count < 1 || count > $intern_47)
      throw new Error('Step count must be an integer between 1 and 10000');
    that.step_0(count);
    return that.snapshot_0();
  }
  ), stepSampled:$entry(function(count, targets, ramp){
    if (!Number.isInteger(count) || count < 1 || count > $intern_47)
      throw new Error('Step count must be an integer between 1 and 10000');
    return that.stepSampled_0(count, targets, ramp || null);
  }
  ), supportsVoltageRamp:true, resetKeepingMemory:$entry(function(text_0, dt, min_0){
    that.resetKeepingMemory_0(text_0, dt, minimumTimestep(min_0, dt));
  }
  ), reset:$entry(function(){
    that.reset_0();
    return that.snapshot_0();
  }
  ), updateCircuit:$entry(function(text_0, dt, retained, min_0){
    that.updateCircuit_0(text_0, dt, retained, minimumTimestep(min_0, dt));
    return that.snapshot_0();
  }
  ), setContact:$entry(function(id_0, position){
    if (!Number.isInteger(id_0) || !Number.isInteger(position))
      throw new Error('Contact ID and position must be integers');
    that.setContact_0(id_0, position);
    return that.snapshot_0();
  }
  ), setSwitch:$entry(function(id_0, closed_0){
    if (!Number.isInteger(id_0) || typeof closed_0 !== 'boolean')
      throw new Error('Switch ID must be an integer and closed must be boolean');
    that.setSwitch_0(id_0, closed_0);
    return that.snapshot_0();
  }
  ), snapshot:$entry(function(){
    return that.snapshot_0();
  }
  )};
  $wnd.oncircuitengineready && $wnd.oncircuitengineready($wnd.CircuitEngine);
}

function $sampleElement(this$static, index_0){
  if (index_0 < 0 || index_0 >= this$static.app.elmList.arrayList.array.length)
    throw toJs(new IllegalArgumentException_0('Invalid sample element'));
  return castTo($get_2(this$static.app.elmList, index_0), 4);
}

function $setContact(this$static, id_0, position){
  var elm, max_0;
  if (id_0 < 0 || id_0 >= this$static.app.elmList.arrayList.array.length || !instanceOf($get_2(this$static.app.elmList, id_0), 23))
    throw toJs(new IllegalArgumentException_0('Expected switch/input element ID'));
  elm = castTo($get_2(this$static.app.elmList, id_0), 23);
  max_0 = instanceOf(elm, 77)?3:instanceOf(elm, 45)?$hasCenterOff(castTo(elm, 45))?2:castTo(elm, 45).throwCount - 1:instanceOf(elm, 59) && (castTo(elm, 59).flags & 1) != 0?2:1;
  if (position < 0 || position > max_0)
    throw toJs(new IllegalArgumentException_0('Invalid contact position'));
  $checkStopped(this$static);
  if (elm.position == position)
    return;
  elm.position = position;
  $analyzeCircuit(this$static.app.sim);
  $preStampAndStampCircuit(this$static.app.sim);
  $checkStopped(this$static);
}

function $setVariableVoltage(this$static, id_0, voltage){
  var elm;
  if (id_0 < 0 || id_0 >= this$static.app.elmList.arrayList.array.length || !instanceOf($get_2(this$static.app.elmList, id_0), 47))
    throw toJs(new IllegalArgumentException_0('Expected variable source ID'));
  elm = castTo($get_2(this$static.app.elmList, id_0), 47);
  if (!(!isNaN(voltage) && !(!isNaN(voltage) && !isFinite(voltage))) || voltage < elm.bias || voltage > elm.maxVoltage)
    throw toJs(new IllegalArgumentException_0('Voltage outside source range'));
  $checkStopped(this$static);
  elm.frequency = voltage;
}

function EngineEntryPoint(){
}

function finite(value_0){
  return !isNaN(value_0) && !(!isNaN(value_0) && !isFinite(value_0));
}

function initializeElement(element){
  instanceOf(element, 60) && (castTo(element, 60).lasttime = sim.t);
  initialize(element);
}

function rampVoltage(from, target, step, count){
  var fraction;
  if (step == count)
    return target;
  fraction = step / count;
  return from * (1 - fraction) + target * fraction;
}

function retainedCount(a){
  if (!Array.isArray(a) || a.length > $intern_46)
    throw new Error('Invalid retained elements');
  for (var i = 0; i < a.length; i++)
    if (!Array.isArray(a[i]) || a[i].length !== 3 || !Number.isInteger(a[i][0]) || !Number.isInteger(a[i][1]) || typeof a[i][2] !== 'boolean')
      throw new Error('Invalid retained entry');
  return a.length;
}

defineClass(195, 1, {}, EngineEntryPoint);
_.advanceSampled = function advanceSampled(count, delayWireCurrents, sample, rampIndex, fromVoltage){
  var completed, hasTrigger, rail, targetVoltage;
  if (this.loadedText == null)
    throw toJs(new IllegalStateException('Load a circuit first'));
  $checkStopped(this);
  hasTrigger = $hasStopTrigger(this);
  rail = rampIndex == -1?null:castTo($sampleElement(this, rampIndex), 47);
  targetVoltage = !rail?0:rail.frequency;
  completed = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [0]);
  !!rail && $setVariableVoltage(this, rampIndex, rampVoltage(fromVoltage, targetVoltage, 1, count));
  try {
    $stepSampled(this.app.sim, count, delayWireCurrents, new EngineEntryPoint$lambda$0$Type(this, sample, hasTrigger, rail, completed, count, fromVoltage, targetVoltage));
  }
   finally {
    !!rail && (rail.frequency = targetVoltage);
  }
  $checkStopped(this);
}
;
_.load_1 = function load(text_0, timeStep, minTimeStep){
  $load(this, text_0, timeStep, minTimeStep);
}
;
_.readCapture_0 = function readCapture(id_0){
  if (id_0 < 0 || id_0 >= this.app.elmList.arrayList.array.length)
    throw toJs(new IllegalArgumentException_0('Invalid recorder ID'));
  return capture(castTo($get_2(this.app.elmList, id_0), 4), this.app.sim.t, this.app.sim.timeStep_0);
}
;
_.reset_0 = function reset_16(){
  if (this.loadedText == null)
    throw toJs(new IllegalStateException('Load a circuit first'));
  $load(this, this.loadedText, this.loadedTimeStep, this.loadedMinTimeStep);
}
;
_.resetKeepingMemory_0 = function resetKeepingMemory(text_0, timeStep, minTimeStep){
  var previous;
  previous = this.app.elmList;
  $load(this, text_0, timeStep, minTimeStep);
  restoreRam(previous, this.app.elmList);
}
;
_.sampleElement = function sampleElement(index_0){
  return $sampleElement(this, index_0);
}
;
_.setContact_0 = function setContact(id_0, position){
  $setContact(this, id_0, position);
}
;
_.setPotPosition_0 = function setPotPosition(id_0, position){
  var changedTopology, element, pot;
  element = $sampleElement(this, id_0);
  if (!instanceOf(element, 57) || !(position >= 0 && position <= 1))
    throw toJs(new IllegalArgumentException_0('Expected a potentiometer and a wiper position between 0 and 1'));
  pot = castTo(element, 57);
  $checkStopped(this);
  if (pot.position != position) {
    changedTopology = pot.position == 0 || pot.position == 1 || position == 0 || position == 1;
    pot.position = position;
    if (changedTopology) {
      $analyzeCircuit(this.app.sim);
      $preStampAndStampCircuit(this.app.sim);
    }
     else {
      $stampCircuit(this.app.sim);
    }
    $checkStopped(this);
  }
  return this.app.sim.t;
}
;
_.setSourceFrequency_0 = function setSourceFrequency(id_0, frequency){
  var element, source, zero;
  if (id_0 < 0 || id_0 >= this.app.elmList.arrayList.array.length)
    throw toJs(new IllegalArgumentException_0('Expected periodic voltage source ID'));
  element = castTo($get_2(this.app.elmList, id_0), 4);
  if (element.___clazz != Lcom_lushprojects_circuitjs1_client_VoltageElm_2_classLit && element.___clazz != Lcom_lushprojects_circuitjs1_client_RailElm_2_classLit)
    throw toJs(new IllegalArgumentException_0('Expected periodic voltage source ID'));
  source = castTo(element, 20);
  if (source.waveform < 1 || source.waveform > 5 || frequency <= 0 || !(!isNaN($intern_19 * frequency) && !(!isNaN($intern_19 * frequency) && !isFinite($intern_19 * frequency))))
    throw toJs(new IllegalArgumentException_0('Invalid periodic source frequency'));
  $checkStopped(this);
  if (source.frequency != frequency) {
    zero = this.app.sim.t - source.frequency * (this.app.sim.t - source.freqTimeZero) / frequency;
    if (!(!isNaN(zero) && !(!isNaN(zero) && !isFinite(zero))))
      throw toJs(new IllegalArgumentException_0('Cannot preserve phase at this frequency'));
    source.freqTimeZero = zero;
    source.frequency = frequency;
  }
  return this.app.sim.t;
}
;
_.setSwitch_0 = function setSwitch(id_0, closed_0){
  if (id_0 < 0 || id_0 >= this.app.elmList.arrayList.array.length || !instanceOf($get_2(this.app.elmList, id_0), 23))
    throw toJs(new IllegalArgumentException_0('Expected a switch element ID'));
  $setContact(this, id_0, closed_0?0:1);
}
;
_.setVariableVoltage_0 = function setVariableVoltage(id_0, voltage){
  $setVariableVoltage(this, id_0, voltage);
}
;
_.snapshot_0 = function snapshot(){
  var elm, i, result;
  result = $newSnapshot(this.app.sim.t, this.app.sim.timeStep_0, this.app.stopMessage, true);
  for (i = 0; i < this.app.elmList.arrayList.array.length; i++) {
    elm = castTo($get_2(this.app.elmList, i), 4);
    $appendElement(result, i, '' + charToString(elm.getDumpType() & $intern_15), elm.getCurrent(), elm.volts);
    $appendMeasurements(result, i, measurements(elm));
  }
  stopRequested(this.app.elmList) && (result['stopRequested'] = true , undefined);
  return result;
}
;
_.step_0 = function step_0(count){
  var i;
  if (this.loadedText == null)
    throw toJs(new IllegalStateException('Load a circuit first'));
  $checkStopped(this);
  if ($hasStopTrigger(this)) {
    for (i = 0; i < count; i++) {
      $stepCircuit(this.app.sim, 1);
      if (stopRequested(this.app.elmList))
        break;
    }
  }
   else {
    $stepCircuit(this.app.sim, count);
  }
  $checkStopped(this);
}
;
_.stepSampled_0 = function stepSampled(count, targets, ramp){
  var that = this, times = [], values = [], delayWireCurrents = true;
  if (!Array.isArray(targets) || targets.length > 32 || !targets.length && !ramp)
    throw new Error('Invalid sample target count');
  if (ramp && (!Number.isInteger(ramp.index) || ramp.index < 0 || !Number.isFinite(ramp.fromVoltage)))
    throw new Error('Invalid variable source ramp');
  function element(index_0){
    if (!Number.isInteger(index_0))
      throw new Error('Invalid sample element');
    return that.sampleElement(index_0);
  }

  function voltageReader(terminal){
    if (terminal === null)
      return function(){
        return 0;
      }
    ;
    var elm = element(terminal.index), post = terminal.post;
    if (!Number.isInteger(post) || post < 0)
      throw new Error('Invalid sample post');
    return function(){
      return elm.volts[post];
    }
    ;
  }

  var read = targets.map(function(target){
    values.push([]);
    if (target.measurement !== undefined) {
      var measured = element(target.measurement), measurement = target.value;
      if (measurement !== 2 && measurement !== 7 && measurement !== 8)
        throw new Error('Invalid scope measurement');
      measured.isWireEquivalent() && (delayWireCurrents = false);
      return function(){
        return measured.getScopeValue(measurement);
      }
      ;
    }
    if (target.currents !== undefined) {
      var branches = target.currents.map(element), polarity = target.sign;
      if (polarity !== 1 && polarity !== -1)
        throw new Error('Invalid sample current sign');
      branches.length && (delayWireCurrents = false);
      return function(){
        var current = 0;
        for (var i = 0; i < branches.length; i++)
          current += branches[i].getCurrent();
        return polarity * current;
      }
      ;
    }
    if (target.current !== undefined) {
      var elm = element(target.current), sign = target.sign;
      if (sign !== 1 && sign !== -1)
        throw new Error('Invalid sample current sign');
      elm.isWireEquivalent() && (delayWireCurrents = false);
      return function(){
        return sign * elm.getCurrent();
      }
      ;
    }
    var positive = voltageReader(target.positive), negative = voltageReader(target.negative);
    return function(){
      return positive() - negative();
    }
    ;
  }
  );
  function sample(t, dt){
    if (!isFinite(t) || !isFinite(dt) || dt <= 0)
      throw new Error('Invalid scope sample time');
    read.length && times.push(Math.max(0, t - dt));
    for (var j = 0; j < read.length; j++) {
      var value_0 = read[j]();
      if (!isFinite(value_0))
        throw new Error('Invalid scope sample');
      values[j].push(value_0);
    }
  }

  this.advanceSampled(count, delayWireCurrents, sample, ramp?ramp.index:-1, ramp?ramp.fromVoltage:0);
  return {raw:this.snapshot_0(), times:times, values:values};
}
;
_.updateCircuit_0 = function updateCircuit(text_0, timeStep, retained, minTimeStep){
  var count, elm, elm$iterator, fresh, i, i0, i1, n, next, o, old, previous, seenNew, seenOld;
  if (this.loadedText == null)
    throw toJs(new IllegalArgumentException_0('Load a circuit first'));
  next = $parse(text_0, timeStep);
  previous = this.app.elmList;
  count = retainedCount(retained);
  seenNew = initUnidimensionalArray(Z_classLit, $intern_22, 5, next.arrayList.array.length, 16, 1);
  seenOld = initUnidimensionalArray(Z_classLit, $intern_22, 5, previous.arrayList.array.length, 16, 1);
  for (i0 = 0; i0 < count; i0++) {
    n = retained[i0][0];
    o = retained[i0][1];
    if (n < 0 || n >= next.arrayList.array.length || o < 0 || o >= previous.arrayList.array.length || seenNew[n] || seenOld[o] || (checkArrayElementIndex(n, next.arrayList.array.length) , castTo($get_0(next.arrayList, n), 4)).___clazz != (checkArrayElementIndex(o, previous.arrayList.array.length) , castTo($get_0(previous.arrayList, o), 4)).___clazz)
      throw toJs(new IllegalArgumentException_0('Invalid retained element mapping'));
    seenNew[n] = true;
    seenOld[o] = true;
  }
  for (i1 = 0; i1 < count; i1++) {
    n = retained[i1][0];
    o = retained[i1][1];
    old = (checkArrayElementIndex(o, previous.arrayList.array.length) , castTo($get_0(previous.arrayList, o), 4));
    fresh = (checkArrayElementIndex(n, next.arrayList.array.length) , castTo($get_0(next.arrayList, n), 4));
    retained[i1][2] && configure_1(old, fresh);
    instanceOf(old, 79) && (castTo(old, 79).text_0 = castTo(fresh, 79).text_0);
    old.x_0 = fresh.x_0;
    old.y_0 = fresh.y_0;
    old.x2 = fresh.x2;
    old.y2 = fresh.y2;
    old.setPoints();
    checkArrayElementIndex(n, next.arrayList.array.length);
    $set(next.arrayList, n, old);
  }
  for (i = 0; i < next.arrayList.array.length; i++)
    seenNew[i] || initializeElement((checkArrayElementIndex(i, next.arrayList.array.length) , castTo($get_0(next.arrayList, i), 4)));
  this.app.elmList = next;
  resetContactPositions(next);
  $configureTimeStep(this, timeStep, minTimeStep, timeStep != this.loadedTimeStep || minTimeStep != this.loadedMinTimeStep);
  if (timeStep != this.loadedTimeStep)
    for (elm$iterator = new ArrayList$1(next.arrayList); elm$iterator.i < elm$iterator.this$01.array.length;) {
      elm = castTo($next_0(elm$iterator), 4);
      instanceOf(elm, 76) && elm.reset_0();
    }
  $analyzeCircuit(this.app.sim);
  $preStampAndStampCircuit(this.app.sim);
  this.loadedText = text_0;
  this.loadedTimeStep = timeStep;
  this.loadedMinTimeStep = minTimeStep;
  $checkStopped(this);
}
;
_.loadedMinTimeStep = 0;
_.loadedTimeStep = 0;
var Lcom_lushprojects_circuitjs1_client_EngineEntryPoint_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineEntryPoint', 195);
function $afterStep(this$static, arg0, arg1){
  return $lambda$0(this$static.$$outer_0, this$static.sample_1, this$static.hasTrigger_2, this$static.rail_3, this$static.completed_4, this$static.count_5, this$static.fromVoltage_6, this$static.targetVoltage_8, arg0, arg1);
}

function EngineEntryPoint$lambda$0$Type($$outer_0, sample_1, hasTrigger_2, rail_3, completed_4, count_5, fromVoltage_6, targetVoltage_8){
  this.$$outer_0 = $$outer_0;
  this.sample_1 = sample_1;
  this.hasTrigger_2 = hasTrigger_2;
  this.rail_3 = rail_3;
  this.completed_4 = completed_4;
  this.count_5 = count_5;
  this.fromVoltage_6 = fromVoltage_6;
  this.targetVoltage_8 = targetVoltage_8;
}

defineClass(210, 1, {}, EngineEntryPoint$lambda$0$Type);
_.count_5 = 0;
_.fromVoltage_6 = 0;
_.hasTrigger_2 = false;
_.targetVoltage_8 = 0;
var Lcom_lushprojects_circuitjs1_client_EngineEntryPoint$lambda$0$Type_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineEntryPoint/lambda$0$Type', 210);
function configure_8(element, fresh){
  var a, b;
  if (instanceOf(element, 126)) {
    a = castTo(element, 126);
    b = castTo(fresh, 126);
    a.inductance = b.inductance;
    a.coilR = b.coilR;
    a.onCurrent = b.onCurrent;
    a.offCurrent = b.offCurrent;
    a.switchingTime = b.switchingTime;
    a.type_0 = b.type_0;
    a.label_0 = b.label_0;
    $setup_1(a.ind, a.inductance, a.coilCurrent, 2);
  }
   else if (instanceOf(element, 80)) {
    a = castTo(element, 80);
    b = castTo(fresh, 80);
    a.r_on = b.r_on;
    a.r_off = b.r_off;
    a.label_0 = b.label_0;
    a.initialPosition = b.initialPosition;
  }
   else if (instanceOf(element, 128)) {
    a = castTo(element, 128);
    b = castTo(fresh, 128);
    a.onDelay = b.onDelay;
    a.offDelay = b.offDelay;
    a.onResistance = b.onResistance;
    a.offResistance = b.offResistance;
  }
   else if (instanceOf(element, 130)) {
    a = castTo(element, 130);
    b = castTo(fresh, 130);
    a.i2t = b.i2t;
    a.resistance = b.resistance;
    a.label_0 = b.label_0;
  }
}

function construct_6(f, x_0, y_0, x2, y2, flags, dt){
  var inductance, initial, initialPosition, type_0;
  type_0 = f[0];
  if ($equals_0(type_0, '425')) {
    require(f.length == 16 && flags == 0 && x_0 == x2 && y_0 == 32 && y2 == 64, 'Invalid relay coil format');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 9, 10, 11]));
    inductance = number_0(f, 7);
    initial = number_0(f, 8);
    require(!isNaN(dt / inductance) && !(!isNaN(dt / inductance) && !isFinite(dt / inductance)) && !isNaN(dt * initial / inductance) && !(!isNaN(dt * initial / inductance) && !isFinite(dt * initial / inductance)), 'Invalid relay coil inductance or initial current');
    require(number_0(f, 12) >= 0, 'Relay delay must be nonnegative');
    integer_0(f, 13, 0, 3);
    integer_0(f, 14, 0, 3);
    integer_0(f, 15, 0, 1);
    return new EngineLinkedRelaySupport$WorkerCoil(x_0, y_0, x2, y2, new StringTokenizer(legacyLabel(f, 6) + ' ' + join_0(f, 7, f.length)));
  }
  if ($equals_0(type_0, '426')) {
    require(f.length == 10 && (flags & -3) == 0 && x_0 == x2 && y_0 == 32 && y2 == 64, 'Invalid relay contact format');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 8]));
    initialPosition = integer_0(f, 9, 0, 1);
    return new EngineLinkedRelaySupport$WorkerContact(x_0, y_0, x2, y2, flags, new StringTokenizer(legacyLabel(f, 6) + ' ' + join_0(f, 7, f.length)), initialPosition);
  }
  if ($equals_0(type_0, '414')) {
    require(f.length == 10 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid time delay relay format');
    require(number_0(f, 6) >= 0, 'Relay delay must be nonnegative');
    require(number_0(f, 7) >= 0, 'Relay delay must be nonnegative');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [8, 9]));
    return new EngineLinkedRelaySupport$WorkerTimeDelayRelay(x_0, y_0, x2, y2, new StringTokenizer(join_0(f, 6, f.length)));
  }
  if ($equals_0(type_0, '428')) {
    require(f.length == 10 && flags == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid motor protection switch format');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7]));
    require($equals_0(f[8], 'true') || $equals_0(f[8], 'false'), 'Invalid motor protection state');
    return new EngineLinkedRelaySupport$WorkerMotorProtection(x_0, y_0, x2, y2, new StringTokenizer(join_0(f, 6, 9) + ' ' + legacyLabel(f, 9)));
  }
  return null;
}

function join_0(f, start_0, end){
  var i, result;
  result = new StringBuilder;
  for (i = start_0; i < end; i++) {
    i > start_0 && (result.string += ' ' , result);
    $append_2(result, f[i]);
  }
  return result.string;
}

function legacyLabel(f, index_0){
  var i, label_0;
  label_0 = decode(f[index_0]);
  require(label_0.length <= 80, 'Relay link label is too long');
  for (i = 0; i < label_0.length; i++)
    require((checkCriticalStringElementIndex(i, label_0.length) , label_0.charCodeAt(i) >= 32), 'Invalid relay link label');
  return label_0.length == 0?'\\0':escape_0(label_0);
}

function resetContactPositions(elements){
  var contact, element, element$iterator;
  for (element$iterator = new ArrayList$1(elements.arrayList); element$iterator.i < element$iterator.this$01.array.length;) {
    element = castTo($next_0(element$iterator), 4);
    if (instanceOf(element, 80)) {
      contact = castTo(element, 80);
      contact.i_position = contact.initialPosition;
    }
  }
}

function $setSwitchPositions(this$static){
  var i, o, s2;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    o = $elementAt(this$static.elmList, i);
    if (instanceOf(o, 63)) {
      s2 = castTo(o, 63);
      $equals_0(s2.label_0, this$static.label_0) && $setPosition_0(s2, 1 - this$static.switchPosition);
    }
  }
}

function $setupPoles(this$static){
  this$static.nCoil1 = 0;
  this$static.nCoil2 = this$static.nCoil1 + 1;
  this$static.nCoil3 = this$static.nCoil1 + 2;
}

defineClass(125, 4, {4:1, 7:1, 125:1});
_.calculateCurrent = function calculateCurrent_13(){
  var voltdiff;
  voltdiff = this.volts[this.nCoil1] - this.volts[this.nCoil3];
  this.coilCurrent = $calculateCurrent_1(this.ind, voltdiff);
}
;
_.doStep = function doStep_21(){
  $doStep_1(this.ind);
}
;
_.dumpXml = function dumpXml_29(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_1(elem, 'lb', this.label_0);
  dumpAttr(elem, 'in', this.inductance);
  dumpAttr(elem, 'oc', this.onCurrent);
  dumpAttr(elem, 'cr', this.coilR);
  dumpAttr(elem, 'ofc', this.offCurrent);
  dumpAttr(elem, 'swt', this.switchingTime);
  dumpAttr_0(elem, 'tp', this.type_0);
}
;
_.getConnection = function getConnection_16(n1, n2){
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_11(n){
  if (n == 0)
    return -this.coilCurrent;
  return this.coilCurrent;
}
;
_.getDumpType = function getDumpType_39(){
  return 425;
}
;
_.getInternalNodeCount = function getInternalNodeCount_8(){
  return 1;
}
;
_.getPost = function getPost_9(n){
  return this.coilPosts[n];
}
;
_.getPostCount = function getPostCount_30(){
  return 2;
}
;
_.reset_0 = function reset_17(){
  $reset(this);
  $reset_6(this.ind);
  this.coilCurrent = 0;
  this.avgCurrent = 0;
}
;
_.setParentList = function setParentList_2(list){
  this.elmList = list;
}
;
_.setPoints = function setPoints_26(){
  var boxWScale;
  $setPoints(this);
  $setupPoles(this);
  $allocNodes(this);
  this.coilPosts = $newPointArray(2);
  this.coilLeads = $newPointArray(2);
  this.coilPosts[0] = this.point1;
  this.coilPosts[1] = this.point2;
  boxWScale = $wnd.Math.min(0.4, 12 / this.dn);
  $interpPoint_1(this.point1, this.point2, this.coilLeads[0], 0.5 - boxWScale);
  $interpPoint_1(this.point1, this.point2, this.coilLeads[1], 0.5 + boxWScale);
  $interpPoint_2(this.point1, this.point2, this.outline[0], 0.5 - boxWScale, -32 * this.dsign);
  $interpPoint_2(this.point1, this.point2, this.outline[1], 0.5 + boxWScale, -32 * this.dsign);
  $interpPoint_2(this.point1, this.point2, this.outline[3], 0.5 - boxWScale, 32 * this.dsign);
  $interpPoint_2(this.point1, this.point2, this.outline[2], 0.5 + boxWScale, 32 * this.dsign);
  this.currentOffset1 = distance(this.coilPosts[0], this.coilLeads[0]);
  this.currentOffset1 + distance(this.coilLeads[0], this.coilLeads[1]);
  this.extraPoints = $newPointArray(4);
  if (this.type_0 == 3) {
    $interpPoint_2(this.coilLeads[0], this.coilLeads[1], this.extraPoints[0], 0.3, 8);
    $interpPoint_2(this.coilLeads[0], this.coilLeads[1], this.extraPoints[1], 0.3, 0);
    $interpPoint_2(this.coilLeads[0], this.coilLeads[1], this.extraPoints[2], 0.7, 0);
    $interpPoint_2(this.coilLeads[0], this.coilLeads[1], this.extraPoints[3], 0.7, -8);
  }
   else {
    this.extraPoints[0] = this.outline[0];
    this.extraPoints[3] = this.outline[1];
    $interpPoint_2(this.coilLeads[0], this.coilLeads[1], this.extraPoints[1], 0, -20);
    $interpPoint_2(this.coilLeads[0], this.coilLeads[1], this.extraPoints[2], 1, -20);
  }
}
;
_.stamp = function stamp_27(){
  $stamp_3(this.ind, this.nodes[this.nCoil1], this.nodes[this.nCoil3]);
  $stampResistor(this.nodes[this.nCoil3], this.nodes[this.nCoil2], this.coilR);
  if (this.type_0 == 1) {
    this.switchingTimeOn = this.switchingTime;
    this.switchingTimeOff = 0;
  }
   else if (this.type_0 == 2) {
    this.switchingTimeOff = this.switchingTime;
    this.switchingTimeOn = 0;
  }
   else {
    this.switchingTimeOff = this.switchingTimeOn = this.switchingTime;
  }
  $setSwitchPositions(this);
}
;
_.startIteration = function startIteration_5(){
  var a, absCurrent, oldSwitchPosition;
  $startIteration_0(this.ind, this.volts[this.nCoil1] - this.volts[this.nCoil3]);
  absCurrent = $wnd.Math.abs(this.coilCurrent);
  a = $wnd.Math.exp(-sim.timeStep_0 * $intern_48);
  this.avgCurrent = a * this.avgCurrent + (1 - a) * absCurrent;
  oldSwitchPosition = this.switchPosition;
  if (this.state == 0) {
    if (this.avgCurrent > this.onCurrent) {
      this.lastTransition = sim.t;
      this.state = 1;
    }
  }
   else if (this.state == 1) {
    if (this.avgCurrent < this.offCurrent)
      this.state = 0;
    else if (sim.t - this.lastTransition > this.switchingTimeOn) {
      this.state = 2;
      this.type_0 == 3?(this.switchPosition = 1 - this.switchPosition):(this.switchPosition = 1);
    }
  }
   else if (this.state == 2) {
    if (this.avgCurrent < this.offCurrent) {
      this.lastTransition = sim.t;
      this.state = 3;
    }
  }
   else if (this.state == 3) {
    if (this.avgCurrent > this.onCurrent)
      this.state = 2;
    else if (sim.t - this.lastTransition > this.switchingTimeOff) {
      this.state = 0;
      this.type_0 != 3 && (this.switchPosition = 0);
    }
  }
  oldSwitchPosition != this.switchPosition && $setSwitchPositions(this);
}
;
_.avgCurrent = 0;
_.coilCurrent = 0;
_.coilR = 0;
_.currentOffset1 = 0;
_.inductance = 0;
_.lastTransition = 0;
_.nCoil1 = 0;
_.nCoil2 = 0;
_.nCoil3 = 0;
_.offCurrent = 0;
_.onCurrent = 0;
_.state = 0;
_.switchPosition = 0;
_.switchingTime = 0;
_.switchingTimeOff = 0;
_.switchingTimeOn = 0;
_.type_0 = 0;
var Lcom_lushprojects_circuitjs1_client_RelayCoilElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'RelayCoilElm', 125);
function EngineLinkedRelaySupport$WorkerCoil(x_0, y_0, x2, y2, st){
  CircuitElm_0.call(this, x_0, y_0, x2, y2, 0);
  this.outline = $newPointArray(4);
  this.label_0 = unescape_0($nextToken(st));
  this.inductance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.coilCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.onCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.coilR = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.offCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.switchingTime = __parseAndValidateDouble($nextToken(st));
  this.type_0 = __parseAndValidateInt($nextToken(st), 10);
  this.state = __parseAndValidateInt($nextToken(st), 10);
  this.switchPosition = __parseAndValidateInt($nextToken(st), 10);
  this.ind = new Inductor(sim);
  $setup_1(this.ind, this.inductance, this.coilCurrent, 2);
  $setupPoles(this);
  $allocNodes(this);
}

defineClass(126, 125, {4:1, 7:1, 126:1, 125:1}, EngineLinkedRelaySupport$WorkerCoil);
_.getCurrent = function getCurrent_1(){
  return this.coilCurrent;
}
;
var Lcom_lushprojects_circuitjs1_client_EngineLinkedRelaySupport$WorkerCoil_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineLinkedRelaySupport/WorkerCoil', 126);
function $setPosition_0(this$static, i_position_){
  this$static.i_position = (this$static.flags & 2) != 0?1 - i_position_:i_position_;
}

function RelayContactElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.label_0 = unescape_0($nextToken(st));
  this.r_on = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.r_off = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  try {
    this.i_position = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $allocNodes(this);
}

defineClass(63, 4, {4:1, 7:1, 63:1});
_.calculateCurrent = function calculateCurrent_14(){
  this.i_position == 1?(this.switchCurrent = 0):(this.switchCurrent = (this.volts[0] - this.volts[1 + this.i_position]) / this.r_on);
}
;
_.doStep = function doStep_22(){
  $stampResistor(this.nodes[0], this.nodes[1], this.i_position == 0?this.r_on:this.r_off);
}
;
_.dumpXml = function dumpXml_30(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_1(elem, 'lb', this.label_0);
  dumpAttr(elem, 'ron', this.r_on);
  dumpAttr(elem, 'roff', this.r_off);
  dumpAttr_0(elem, 'ip', this.i_position);
}
;
_.getConnection = function getConnection_17(n1, n2){
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_12(n){
  if (n == 0)
    return -this.switchCurrent;
  if (n == 1 + this.i_position)
    return this.switchCurrent;
  return 0;
}
;
_.getDumpType = function getDumpType_40(){
  return 426;
}
;
_.getPost = function getPost_10(n){
  return this.swposts[n];
}
;
_.getPostCount = function getPostCount_31(){
  return 2;
}
;
_.nonLinear_0 = function nonLinear_8(){
  return true;
}
;
_.reset_0 = function reset_18(){
  $reset(this);
  this.switchCurrent = 0;
  this.i_position = 0;
}
;
_.setPoints = function setPoints_27(){
  var ds, j;
  $setPoints(this);
  $allocNodes(this);
  this.openhs = this.dsign * 16;
  $calcLeads(this, 32);
  this.swposts = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, 3, 0, 1);
  this.swpoles = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, 3, 0, 1);
  for (j = 0; j != 3; j++) {
    this.swposts[j] = new Point;
    this.swpoles[j] = new Point;
  }
  $interpPoint_2(this.lead1, this.lead2, this.swpoles[0], 0, 0);
  $interpPoint_2(this.lead1, this.lead2, this.swpoles[1], 1, 0);
  $interpPoint_2(this.lead1, this.lead2, this.swpoles[2], 1, this.openhs);
  $interpPoint_2(this.point1, this.point2, this.swposts[0], 0, 0);
  $interpPoint_2(this.point1, this.point2, this.swposts[1], 1, 0);
  $interpPoint_2(this.point1, this.point2, this.swposts[2], 1, this.openhs);
  new Point;
  if ((this.flags & 4) != 0) {
    this.extraPoints = $newPointArray(5);
    ds = 22 * this.dsign;
    $interpPoint_2(this.lead1, this.lead2, this.extraPoints[2], 0.4375, ds);
    $interpPoint_2(this.lead1, this.lead2, this.extraPoints[3], 0.5625, ds);
  }
}
;
_.stamp = function stamp_28(){
}
;
_.i_position = 0;
_.openhs = 0;
_.r_off = 0;
_.r_on = 0;
_.switchCurrent = 0;
var Lcom_lushprojects_circuitjs1_client_RelayContactElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'RelayContactElm', 63);
function EngineLinkedRelaySupport$WorkerContact(x_0, y_0, x2, y2, flags, st, initialPosition){
  RelayContactElm.call(this, x_0, y_0, x2, y2, flags, st);
  this.initialPosition = initialPosition;
}

defineClass(80, 63, {4:1, 7:1, 80:1, 63:1}, EngineLinkedRelaySupport$WorkerContact);
_.getCurrent = function getCurrent_2(){
  return (this.volts[0] - this.volts[1]) / (this.i_position == 0?this.r_on:this.r_off);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_13(n){
  return n == 0?-((this.volts[0] - this.volts[1]) / (this.i_position == 0?this.r_on:this.r_off)):(this.volts[0] - this.volts[1]) / (this.i_position == 0?this.r_on:this.r_off);
}
;
_.initialPosition = 0;
var Lcom_lushprojects_circuitjs1_client_EngineLinkedRelaySupport$WorkerContact_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineLinkedRelaySupport/WorkerContact', 80);
function $setSwitchPositions_0(this$static){
  var i, o, s2, switchPosition;
  switchPosition = this$static.blown?0:1;
  for (i = 0; i != sim.elmList.arrayList.array.length; i++) {
    o = $elementAt(sim.elmList, i);
    if (instanceOf(o, 63)) {
      s2 = castTo(o, 63);
      $equals_0(s2.label_0, this$static.label_0) && (s2.i_position = (s2.flags & 2) != 0?1 - switchPosition:switchPosition);
    }
  }
}

function $stamp_2(){
  var i;
  for (i = 0; i != 6; i++)
  ;
}

function MotorProtectionSwitchElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.resistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.i2t = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.blown = $booleanValue(($clinit_Boolean() , $equalsIgnoreCase($nextToken(st))));
  this.label_0 = '';
  try {
    this.label_0 = unescape_0($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.heats = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
}

defineClass(129, 4, {4:1, 7:1, 129:1});
_.calculateCurrent = function calculateCurrent_15(){
  var i;
  for (i = 0; i != 3; i++)
    this.currents_0[i] = (this.volts[i * 2] - this.volts[i * 2 + 1]) / (this.blown?$intern_49:this.resistance);
}
;
_.doStep = function doStep_23(){
  var i;
  for (i = 0; i != 3; i++)
    $stampResistor(this.nodes[i * 2], this.nodes[i * 2 + 1], this.blown?$intern_49:this.resistance);
}
;
_.dumpXml = function dumpXml_31(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 're', this.resistance);
  dumpAttr(elem, 'i2', this.i2t);
  dumpAttr_2(elem, 'bl', this.blown);
  dumpAttr_1(elem, 'la', this.label_0);
}
;
_.getConnection = function getConnection_18(n1, n2){
  return (n1 / 2 | 0) == (n2 / 2 | 0);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_14(n){
  if (n % 2 == 1)
    return this.currents_0[n / 2 | 0];
  return -this.currents_0[n / 2 | 0];
}
;
_.getDumpType = function getDumpType_41(){
  return 428;
}
;
_.getPost = function getPost_11(n){
  return this.posts[n];
}
;
_.getPostCount = function getPostCount_32(){
  return 6;
}
;
_.nonLinear_0 = function nonLinear_9(){
  return true;
}
;
_.reset_0 = function reset_19(){
  $reset(this);
  this.heats = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
  this.blown = false;
  $setSwitchPositions_0(this);
}
;
_.setPoints = function setPoints_28(){
  var i;
  $setPoints(this);
  this.posts = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, 6, 0, 1);
  this.leads = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, 6, 0, 1);
  for (i = 0; i != 3; i++) {
    this.posts[i * 2] = new Point_0(this.x_0 + i * 48, this.y_0);
    this.posts[i * 2 + 1] = new Point_0(this.x_0 + i * 48, this.y_0 + 192);
    this.leads[i * 2] = new Point_0(this.x_0 + i * 48, this.y_0 + 80);
    this.leads[i * 2 + 1] = new Point_0(this.x_0 + i * 48, this.y_0 + 176);
  }
}
;
_.stamp = function stamp_29(){
  $stamp_2();
}
;
_.startIteration = function startIteration_6(){
  var heat, i, j, wasBlown;
  wasBlown = this.blown;
  for (j = 0; j != 3; j++) {
    i = this.currents_0[j];
    heat = this.heats[j];
    heat += i * i * sim.timeStep_0;
    heat -= sim.timeStep_0 * this.i2t / 3;
    heat < 0 && (heat = 0);
    heat > this.i2t && (this.blown = true);
    this.heats[j] = heat;
  }
  this.blown != wasBlown && $setSwitchPositions_0(this);
}
;
_.blown = false;
_.i2t = 0;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_MotorProtectionSwitchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'MotorProtectionSwitchElm', 129);
function EngineLinkedRelaySupport$WorkerMotorProtection(x_0, y_0, x2, y2, st){
  MotorProtectionSwitchElm.call(this, x_0, y_0, x2, y2, st);
  $allocNodes(this);
}

defineClass(130, 129, {4:1, 7:1, 130:1, 129:1}, EngineLinkedRelaySupport$WorkerMotorProtection);
_.stamp = function stamp_30(){
  $stamp_2();
  $setSwitchPositions_0(this);
}
;
var Lcom_lushprojects_circuitjs1_client_EngineLinkedRelaySupport$WorkerMotorProtection_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineLinkedRelaySupport/WorkerMotorProtection', 130);
defineClass(127, 10, {10:1, 4:1, 7:1, 127:1});
_.doStep = function doStep_24(){
  this.resistance = this.onState?this.onResistance:this.offResistance;
  $stampResistor(this.nodes[2], this.nodes[3], this.resistance);
}
;
_.dumpXml = function dumpXml_32(doc, elem){
  $dumpXml(this, elem);
  dumpAttr(elem, 'ond', this.onDelay);
  dumpAttr(elem, 'ofd', this.offDelay);
  dumpAttr(elem, 'onr', this.onResistance);
  dumpAttr(elem, 'ofr', this.offResistance);
}
;
_.getDumpType = function getDumpType_42(){
  return 414;
}
;
_.getPostCount = function getPostCount_33(){
  return 4;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_25(){
  return 0;
}
;
_.nonLinear_0 = function nonLinear_10(){
  return true;
}
;
_.reset_0 = function reset_20(){
  this.lastTransition = 0;
  this.poweredState = this.onState = false;
}
;
_.setupPins = function setupPins_15(){
  this.sizeX = 2;
  this.sizeY = 2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 4, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 1, 2, 'Vin');
  this.pins[1] = new ChipElm$Pin(this, 1, 3, 'gnd');
  this.pins[2] = new ChipElm$Pin(this, 0, 2, 'in');
  this.pins[3] = new ChipElm$Pin(this, 0, 3, 'out');
}
;
_.stamp = function stamp_31(){
  this.resistance = this.onState?this.onResistance:this.offResistance;
  $stampResistor(this.nodes[0], this.nodes[1], $intern_47);
}
;
_.stepFinished = function stepFinished_10(){
  var oldState;
  oldState = this.poweredState;
  this.poweredState = this.volts[0] - this.volts[1] > 2.5;
  oldState != this.poweredState && (this.lastTransition = sim.t);
  sim.t > this.lastTransition + (this.poweredState?this.onDelay:this.offDelay) && (this.onState = this.poweredState);
}
;
_.lastTransition = 0;
_.offDelay = 0;
_.offResistance = 0;
_.onDelay = 0;
_.onResistance = 0;
_.onState = false;
_.poweredState = false;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_TimeDelayRelayElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TimeDelayRelayElm', 127);
function EngineLinkedRelaySupport$WorkerTimeDelayRelay(x_0, y_0, x2, y2, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, x_0, y_0, x2, y2, 0, st);
  this.onDelay = __parseAndValidateDouble($nextToken(st));
  this.offDelay = __parseAndValidateDouble($nextToken(st));
  this.onResistance = __parseAndValidateDouble($nextToken(st));
  this.offResistance = this.resistance = __parseAndValidateDouble($nextToken(st));
  $allocNodes(this);
}

defineClass(128, 127, {10:1, 4:1, 7:1, 128:1, 127:1}, EngineLinkedRelaySupport$WorkerTimeDelayRelay);
_.getConnection = function getConnection_19(a, b){
  return (a / 2 | 0) == (b / 2 | 0);
}
;
var Lcom_lushprojects_circuitjs1_client_EngineLinkedRelaySupport$WorkerTimeDelayRelay_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineLinkedRelaySupport/WorkerTimeDelayRelay', 128);
function construct_7(fields, x_0, y_0, x2, y2, flags){
  var addressBits, args, args0, contents, count, custom, dataBits, high, i, index_0, initial, inputs, logic, mask, memory, model, name_0, outputs, part, ram, rom, row, row$array, row$index, row$max, rule, rules_0, terms, transceiver, type_0, words;
  type_0 = fields[0];
  logic = $equals_0(type_0, '208');
  ram = $equals_0(type_0, '413');
  rom = $equals_0(type_0, '436');
  transceiver = $equals_0(type_0, 'BusTransceiver');
  if (!(logic || ram || rom || transceiver))
    return null;
  custom = (flags & $intern_17) != 0;
  index_0 = custom?7:6;
  count = logic?5:transceiver?1:3;
  mask = $intern_17 | (ram || rom?6:0) | (rom?$intern_44:0);
  require(fields.length == index_0 + count && (flags & ~mask) == 0 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32, 'Invalid custom logic or memory record');
  high = custom?number_0(fields, 6):5;
  require(high > 0, 'Logic voltage must be positive');
  if (logic) {
    name_0 = decode(fields[index_0]);
    inputs = labels_0(decode(fields[index_0 + 1]));
    outputs = labels_0(decode(fields[index_0 + 2]));
    rules_0 = decode(fields[index_0 + 3]);
    initial = decode(fields[index_0 + 4]);
    require(name_0.length <= 400 && $trim(name_0).length != 0 && inputs.length <= 16 && outputs.length >= 1 && outputs.length <= 16 && rules_0.length <= $intern_17 && (initial.length == 0 || initial.length == outputs.length && (new RegExp('^([01]+)$')).test(initial)), 'Invalid custom logic pins or initial state');
    for (row$array = $split(rules_0, '\\r?\\n', 0) , row$index = 0 , row$max = row$array.length; row$index < row$max; ++row$index) {
      row = row$array[row$index];
      rule = $replace($trim(row), ' ', '').toLowerCase();
      if (rule.length == 0 || $equals_0(rule.substr(0, 1), '#'))
        continue;
      terms = $split(rule, '=', -1);
      require(terms.length == 2 && terms[0].length >= inputs.length && terms[0].length <= inputs.length + outputs.length && $matches(terms[0], '[01?+a-z-]*') && terms[1].length == outputs.length && $matches(terms[1], '[01_a-z]+'), 'Invalid custom logic rule');
    }
    model = new CustomLogicModel;
    model.name_0 = name_0;
    model.inputs = inputs;
    model.outputs = outputs;
    model.infoText = name_0;
    model.rules_0 = rules_0;
    $parseRules(model);
    getModelWithName_0('wires-worker-model');
    $putStringValue(modelMap, 'wires-worker-model', model);
    try {
      args0 = new StringBuilder_0(custom?high + ' ':'');
      args0.string += 'wires-worker-model';
      for (i = 0; i < outputs.length; i++)
        $append_0((args0.string += ' ' , args0), initial.length != 0 && (checkCriticalStringElementIndex(i, initial.length) , initial.charCodeAt(i) == 49)?high:0);
      return new EngineLogicMemorySupport$WorkerLogic(x_0, y_0, x2, y2, flags, new StringTokenizer(args0.string));
    }
     finally {
      $removeStringValue(modelMap, 'wires-worker-model');
    }
  }
  addressBits = integer_0(fields, index_0, 2, 16);
  if (transceiver) {
    part = new BusTransceiverElm(x_0, y_0);
    part.x2 = x2;
    part.y2 = y2;
    part.highVoltage = high;
    part.dataBits = addressBits;
    $setupPins_0(part);
    return part;
  }
  dataBits = integer_0(fields, index_0 + 1, 2, 16);
  contents = decode(fields[index_0 + 2]);
  words = memoryWords(contents, addressBits, dataBits, (flags & 4) != 0);
  args = new StringTokenizer((custom?high + ' ':'') + addressBits + ' ' + dataBits + ' -2');
  memory = ram?new SRAMElm(x_0, y_0, x2, y2, flags, args):new ROMElm(x_0, y_0, x2, y2, flags & -16385, args);
  if (rom && (flags & $intern_44) != 0) {
    memory.bitOrder = 2;
    memory.setupPins();
  }
  memory.map_0 = words;
  (flags & 2) != 0 && (memory.initialMap = new HashMap_1(words));
  return memory;
}

function labels_0(text_0){
  var entry, entry$array, entry$index, entry$max, labels, name_0;
  require(text_0.length <= 400, 'Pin labels too long');
  labels = new ArrayList;
  for (entry$array = $split(text_0, ',', 0) , entry$index = 0 , entry$max = entry$array.length; entry$index < entry$max; ++entry$index) {
    entry = entry$array[entry$index];
    name_0 = $trim(entry);
    require(name_0.length <= 24, 'Pin label too long');
    name_0.length == 0 || (labels.array[labels.array.length] = name_0 , true);
  }
  return castTo($toArray_0(labels, initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_36, 2, labels.array.length, 6, 1)), 74);
}

function memoryWords(contents, addressBits, dataBits, hex){
  var address, pair, row, row$array, row$index, row$max, token, token$array, token$index, token$max, value_0, words;
  require(contents.length <= 65536, 'Memory contents too long');
  words = new HashMap;
  for (row$array = $split(contents, '\\r?\\n', 0) , row$index = 0 , row$max = row$array.length; row$index < row$max; ++row$index) {
    row = row$array[row$index];
    if ($trim(row).length == 0)
      continue;
    pair = $split(row, ':', -1);
    require(pair.length == 2 && $trim(pair[1]).length != 0, 'Expected memory address and data');
    address = word($trim(pair[0]), hex);
    for (token$array = $split($trim(pair[1]), '\\s+', 0) , token$index = 0 , token$max = token$array.length; token$index < token$max; ++token$index) {
      token = token$array[token$index];
      value_0 = word(token, hex);
      require(address >= 0 && address < 1 << addressBits && value_0 >= 0 && value_0 < 1 << dataBits, 'Memory word outside width');
      $put(words, valueOf(address++), valueOf(value_0));
    }
  }
  return words;
}

function restoreRam(previous, fresh){
  var i, next, old;
  for (i = 0; i < previous.arrayList.array.length && i < fresh.arrayList.array.length; i++) {
    old = (checkArrayElementIndex(i, previous.arrayList.array.length) , castTo($get_0(previous.arrayList, i), 4));
    next = (checkArrayElementIndex(i, fresh.arrayList.array.length) , castTo($get_0(fresh.arrayList, i), 4));
    instanceOf(old, 69) && !instanceOf(old, 151) && instanceOf(next, 69) && !instanceOf(next, 151) && (next.flags & 2) == 0 && (castTo(next, 69).map_0 = new HashMap_1(castTo(old, 69).map_0));
  }
}

function word(token, hex){
  if ((new RegExp('^(0[xX][0-9a-fA-F]+)$')).test(token))
    return __parseAndValidateInt(token.substr(2), 16);
  if ((new RegExp('^(0[bB][01]+)$')).test(token))
    return __parseAndValidateInt(token.substr(2), 2);
  require((new RegExp('^(' + (hex?'[0-9a-fA-F]+':'[0-9]+') + ')$')).test(token), 'Invalid memory word');
  return __parseAndValidateInt(token, hex?16:10);
}

function EngineLogicMemorySupport$WorkerLogic(x_0, y_0, x2, y2, flags, st){
  $clinit_ChipElm();
  CustomLogicElm_0.call(this, x_0, y_0, x2, y2, flags, st);
}

defineClass(227, 184, $intern_18, EngineLogicMemorySupport$WorkerLogic);
_.getMatrixConnection = function getMatrixConnection_5(a, b){
  var i;
  if (!(!!this.model && this.model.triState))
    return false;
  for (i = 0; i < this.outputCount; i++)
    if ($comparePair(a, b, this.inputCount + i, this.postCount + i))
      return true;
  return false;
}
;
_.setVoltageSource = function setVoltageSource_11(j, source){
  $setVoltageSource(this, j, source);
  !!this.model && this.model.triState && $setNodes(source, ground, this.nodes[this.postCount + j]);
}
;
var Lcom_lushprojects_circuitjs1_client_EngineLogicMemorySupport$WorkerLogic_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineLogicMemorySupport/WorkerLogic', 227);
function array_0(obj, key, values){
  obj[key] = values?Array.prototype.slice.call(values):[];
}

function capture(elm, now_0, dt){
  var count, data_0, e, i, i0, ptr, recorder, result, start_0, step, times, values;
  if (instanceOf(elm, 54)) {
    e = castTo(elm, 54);
    data_0 = e.data_0;
    ptr = e.dataFull?e.dataPtr:0;
    count = e.dataFull?e.dataCount:e.dataPtr;
    step = dt;
    start_0 = count == 0?now_0:now_0 - count * dt;
  }
   else if (instanceOf(elm, 49)) {
    e = castTo(elm, 49);
    data_0 = e.data_0;
    ptr = e.dataFull?e.dataPtr:0;
    count = e.dataFull?e.dataCount:e.dataPtr;
    step = e.sampleStep;
    start_0 = e.dataFull?e.nextDataSample - count * step:e.dataStart + step;
  }
   else 
    throw toJs(new IllegalArgumentException_0('Expected data/audio recorder'));
  values = initUnidimensionalArray(D_classLit, $intern_11, 5, count, 15, 1);
  for (i0 = 0; i0 < count; i0++)
    values[i0] = data_0[(ptr + i0) % data_0.length];
  result = {};
  if (instanceOf(elm, 124) && castTo(elm, 124).variableTiming && count > 0) {
    recorder = castTo(elm, 124);
    times = initUnidimensionalArray(D_classLit, $intern_11, 5, count, 15, 1);
    for (i = 0; i < count; i++)
      times[i] = recorder.times_0[(ptr + i) % data_0.length];
    array_0(result, 'times', times);
    start_0 = times[0];
  }
  array_0(result, 'values', values);
  put(result, 'timeStep', step);
  put(result, 'startTime', start_0);
  return result;
}

function construct_8(f, dt){
  var allowed, args, bits, count, det, duration, elm, flags, hi, high, i, label_0, lo, lookup, low, name_0, rate, st, threshold, type_0, v, value_0, x_0, x2, y_0, y2;
  type_0 = f[0];
  count = $equals_0(type_0, '172')?13:$equals_0(type_0, '181')?11:$equals_0(type_0, '207')?7:$equals_0(type_0, 'p')?9:$equals_0(type_0, 'bli')?10:$equals_0(type_0, '433')?7:$equals_0(type_0, 'ins')?9:$equals_0(type_0, '216') || $equals_0(type_0, '370') || $equals_0(type_0, '420') || $equals_0(type_0, '368') || $equals_0(type_0, 'instruction')?8:$equals_0(type_0, '210')?7:$equals_0(type_0, '211') || $equals_0(type_0, '408')?9:$equals_0(type_0, '415')?14:$equals_0(type_0, '427')?13:0;
  if (count == 0)
    return null;
  require(f.length == count || $equals_0(type_0, 'instruction') && f.length == count + 1, 'Invalid output/source field count');
  x_0 = __parseAndValidateInt(f[1], 10);
  y_0 = __parseAndValidateInt(f[2], 10);
  x2 = __parseAndValidateInt(f[3], 10);
  y2 = __parseAndValidateInt(f[4], 10);
  flags = __parseAndValidateInt(f[5], 10);
  allowed = $equals_0(type_0, 'p') || $equals_0(type_0, '370')?3:$equals_0(type_0, '207')?4:$equals_0(type_0, '368')?1:0;
  require(flags == allowed, 'Unsupported output/source flags');
  ($equals_0(type_0, '420') || $equals_0(type_0, '427') || $equals_0(type_0, 'instruction')) && require(y_0 == 32 && y2 == 32 && x2 - x_0 == 64, 'Invalid output chip geometry');
  args = '';
  for (i = 6; i < f.length; i++)
    args += f[i] + ' ';
  st = new StringTokenizer(args);
  if ($equals_0(type_0, 'bli')) {
    bits = integer_0(f, 6, 2, 32);
    value_0 = __parseAndValidateLong(f[7]);
    high = number_0(f, 8);
    low = number_0(f, 9);
    require(compare_0(value_0, 0) >= 0 && lt(value_0, createLongEmul(shl(isSmallLong0(1)?toBigLong(1):1, bits))) && !isNaN(high - low) && !(!isNaN(high - low) && !isFinite(high - low)), 'Invalid bus input value or levels');
    elm = new BusLogicInputElm(x_0, y_0);
    elm.x2 = x2;
    elm.y2 = y2;
    elm.busWidth = bits;
    elm.value_0 = toInt(value_0);
    elm.hiV = high;
    elm.loV = low;
    $allocNodes(elm);
    return elm;
  }
  if ($equals_0(type_0, '433')) {
    integer_0(f, 6, 2, 32);
    require(y_0 == 32 && y2 == 32 && x2 - x_0 == 64, 'Invalid bus splitter geometry');
    return new BusSplitterElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '172')) {
    require($equals_0(f[6], '6') && $equals_0(f[10], '0') && $equals_0(f[11], '0.5'), 'Invalid variable source waveform');
    v = number_0(f, 7);
    hi = number_0(f, 8);
    lo = number_0(f, 9);
    require(lo < hi && !isNaN(hi - lo) && !(!isNaN(hi - lo) && !isFinite(hi - lo)) && v >= lo && v <= hi, 'Invalid variable source range/value');
    label_0 = decode(f[12]);
    require(label_0.length <= 80, 'Source label too long');
    elm = new VarRailElm(x_0, y_0, x2, y2, new StringTokenizer('6 ' + v + ' ' + hi + ' ' + lo + ' 0 0.5 Voltage'));
    elm.sliderText = label_0;
    return elm;
  }
  if ($equals_0(type_0, '181')) {
    require(number_0(f, 6) >= 293 && number_0(f, 6) <= 5000, 'Invalid initial lamp temperature');
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 8, 9, 10]));
    return new LampElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '207')) {
    name_0 = decode(f[6]);
    require(name_0.length > 0 && name_0.length <= 256, 'Invalid private net label');
    return new LabeledNodeElm(x_0, y_0, x2, y2, new StringTokenizer(escape_0(name_0)));
  }
  if ($equals_0(type_0, 'p')) {
    integer_0(f, 6, 0, 5);
    require($equals_0(f[7], '0') && number_0(f, 8) >= 0 && (number_0(f, 8) == 0 || finite_0(1 / number_0(f, 8))), 'Invalid voltmeter resistance/scale');
    return new ProbeElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '216')) {
    require(number_0(f, 6) >= 0 && number_0(f, 6) <= 1, 'Invalid test current');
    require(number_0(f, 7) >= 0, 'Invalid current compliance');
    elm = new OhmMeterElm(x_0, y_0, x2, y2, st);
    elm.currentValue = number_0(f, 6);
    return elm;
  }
  if ($equals_0(type_0, '370')) {
    integer_0(f, 6, 0, 1);
    require($equals_0(f[7], '0'), 'Invalid ammeter scale');
    return new AmmeterElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '420')) {
    require($equals_0(f[6], '32'), 'Invalid wattmeter width');
    integer_0(f, 7, 0, 1);
    return new WattmeterElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '368')) {
    integer_0(f, 6, 0, 5);
    label_0 = decode(f[7]);
    require(label_0.length <= 80, 'Test-point label too long');
    return new TestPointElm(x_0, y_0, x2, y2, new StringTokenizer(f[6] + ' ' + escape_0(label_0)));
  }
  if ($equals_0(type_0, 'instruction') || $equals_0(type_0, 'ins')) {
    threshold = number_0(f, 6);
    lookup = decode(f[7]);
    require(lookup.length <= 4096, 'Lookup too long');
    bits = f.length == 9?integer_0(f, 8, 1, 16):4;
    return new EngineOutputSupport$EngineInstructionDisplay(x_0, y_0, x2, y2, threshold, lookup, bits, $equals_0(type_0, 'ins'));
  }
  if ($equals_0(type_0, '210')) {
    integer_0(f, 6, 1, $intern_46);
    return new EngineOutputSupport$EngineDataRecorder(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '211')) {
    duration = number_0(f, 6);
    rate = integer_0(f, 7, 8000, 48000);
    require((rate == 8000 || rate == 11025 || rate == 16000 || rate == 22050 || rate == 44100 || rate == 48000) && duration >= $intern_28 && duration <= 10 && $wnd.Math.floor(rate * duration) >= 1 && rate * duration <= $intern_50 && dt <= 1 / rate && $equals_0(f[8], '1'), 'Invalid audio capture duration/rate/timestep');
    return new AudioOutputElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '408')) {
    number_0(f, 6);
    integer_0(f, 7, 0, 1);
    require(number_0(f, 8) >= 0, 'Trigger delay must be nonnegative');
    return new StopTriggerElm(x_0, y_0, x2, y2, st);
  }
  if ($equals_0(type_0, '415')) {
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7, 10, 11, 12]));
    require(number_0(f, 8) >= 0 && number_0(f, 9) >= 0, 'Invalid motor constant');
    number_0(f, 13);
    return new DCMotorElm(x_0, y_0, x2, y2, st);
  }
  positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7, 8, 9, 10, 12]));
  require(number_0(f, 11) >= 0, 'Invalid motor friction');
  det = number_0(f, 8) * number_0(f, 9) - number_0(f, 10) * number_0(f, 10);
  require(!isNaN(det) && !(!isNaN(det) && !isFinite(det)) && det > 0 && !isNaN(1 / det) && !(!isNaN(1 / det) && !isFinite(1 / det)), 'Invalid motor inductance matrix');
  return new ThreePhaseMotorElm(x_0, y_0, x2, y2, st);
}

function decode(value_0){
  return value_0 === '%00'?'':decodeURIComponent(value_0);
}

function finite_0(v){
  return !isNaN(v) && !(!isNaN(v) && !isFinite(v));
}

function initialize(elm){
  var e;
  if (instanceOf(elm, 49)) {
    e = castTo(elm, 49);
    e.dataStart = sim.t;
    e.nextDataSample = e.dataStart + e.sampleStep;
    e.dataSampleCount = 0;
    e.dataSample = 0;
  }
}

function integer_0(f, i, min_0, max_0){
  var v;
  v = __parseAndValidateInt(f[i], 10);
  require(v >= min_0 && v <= max_0, 'Invalid output integer parameter');
  return v;
}

function measurements(elm){
  var display, e, i, relay, result, value_0;
  result = {};
  if (instanceOf(elm, 47))
    put(result, 'voltage', castTo(elm, 47).frequency);
  else if (instanceOf(elm, 81)) {
    relay = castTo(elm, 81);
    put(result, 'coilCurrent', relay.coilCurrent);
    put(result, 'position', relay.i_position);
    put(result, 'travel', relay.d_position);
  }
   else if (instanceOf(elm, 125)) {
    result['energized'] = castTo(elm, 125).switchPosition == 1;
  }
   else if (instanceOf(elm, 63)) {
    result['closed'] = castTo(elm, 63).i_position == 0;
  }
   else if (instanceOf(elm, 127)) {
    result['closed'] = castTo(elm, 127).onState;
  }
   else if (instanceOf(elm, 129)) {
    result['blown'] = castTo(elm, 129).blown;
  }
   else if (instanceOf(elm, 82)) {
    e = castTo(elm, 82);
    put(result, 'temperature', e.temp);
    put(result, 'resistance', e.resistance);
    put(result, 'power', (e.volts[0] - e.volts[1]) * e.current_1);
  }
   else if (instanceOf(elm, 83)) {
    e = castTo(elm, 83);
    put(result, 'value', meter(e.meter, e.volts[0] - e.volts[1], e.rmsV, e.lastMaxV, e.lastMinV, e.binaryLevel));
  }
   else if (instanceOf(elm, 84)) {
    e = castTo(elm, 84);
    put(result, 'value', meter(e.meter, e.volts[0], e.rmsV, e.lastMaxV, e.lastMinV, e.binaryLevel));
  }
   else if (instanceOf(elm, 163)) {
    put(result, 'value', elm.getCurrent() == 0?NaN:elm.getVoltageDiff() / elm.getCurrent());
  }
   else if (instanceOf(elm, 85)) {
    e = castTo(elm, 85);
    put(result, 'value', e.meter == 0?e.current_1:e.rmsI);
  }
   else if (instanceOf(elm, 86)) {
    e = castTo(elm, 86);
    put(result, 'value', e.meter == 0?(e.volts[2] - e.volts[0]) * e.currents_0[1]:e.avgPower);
    put(result, 'voltage', e.volts[2] - e.volts[0]);
    put(result, 'current', e.currents_0[1]);
  }
   else if (instanceOf(elm, 87)) {
    display = castTo(elm, 87);
    value_0 = 0;
    for (i = 0; i < display.bitCount; i++)
      display.pins[i].value_0 && (value_0 |= 1 << i);
    put(result, 'value', value_0);
    result['text'] = toString_16(value_0, display.displayMode == 1?16:display.displayMode == 2?8:10).toUpperCase();
  }
   else if (instanceOf(elm, 91))
    array_0(result, 'segments', segmentLevels(castTo(elm, 91)));
  else if (instanceOf(elm, 68)) {
    result['text'] = $getDisplayText(castTo(elm, 68));
  }
   else if (instanceOf(elm, 92))
    array_0(result, 'currents', castTo(elm, 92).currents_0);
  else if (instanceOf(elm, 54)) {
    e = castTo(elm, 54);
    put(result, 'samples', e.dataFull?e.dataCount:e.dataPtr);
  }
   else if (instanceOf(elm, 49)) {
    e = castTo(elm, 49);
    put(result, 'samples', e.dataFull?e.dataCount:e.dataPtr);
  }
   else if (instanceOf(elm, 51)) {
    result['stopped'] = castTo(elm, 51).stopped;
  }
   else if (instanceOf(elm, 64)) {
    e = castTo(elm, 64);
    put(result, 'speed', e.speed);
    put(result, 'angle', e.angle);
    put(result, 'current', e.coilCurrent);
  }
   else if (instanceOf(elm, 88)) {
    e = castTo(elm, 88);
    put(result, 'speed', e.speed);
    put(result, 'angle', e.angle);
  }
   else if (instanceOf(elm, 93))
    put(result, 'frequency', castTo(elm, 93).frequency);
  else if (instanceOf(elm, 94)) {
    result['conducting'] = castTo(elm, 94).state;
  }
   else if (instanceOf(elm, 95)) {
    result['blown'] = castTo(elm, 95).blown;
  }
   else if (instanceOf(elm, 96))
    put(result, 'resistance', castTo(elm, 96).resistance);
  else if (instanceOf(elm, 89)) {
    e = castTo(elm, 89);
    put(result, 'lux', e.lux);
    put(result, 'resistance', e.resistance);
  }
   else if (instanceOf(elm, 90)) {
    e = castTo(elm, 90);
    put(result, 'temperature', e.temperature);
    put(result, 'resistance', e.resistance);
  }
   else 
    instanceOf(elm, 97)?put(result, 'anodeCurrent', castTo(elm, 97).ia):instanceOf(elm, 98)?(result['conducting'] = castTo(elm, 98).state , undefined):instanceOf(elm, 100)?(result['conducting'] = castTo(elm, 100).state , undefined):instanceOf(elm, 101) && put(result, 'capacitance', castTo(elm, 101).capacitance);
  return result;
}

function meter(mode, v, rms, max_0, min_0, binary){
  return mode == 0?v:mode == 1?rms:mode == 2?max_0:mode == 3?min_0:mode == 4?max_0 - min_0:binary;
}

function number_0(f, i){
  var v;
  v = __parseAndValidateDouble(f[i]);
  require(!isNaN(v) && !(!isNaN(v) && !isFinite(v)), 'Non-finite output parameter');
  return v;
}

function positive_0(f, indices){
  var i, i$index, i$max;
  for (i$index = 0 , i$max = indices.length; i$index < i$max; ++i$index) {
    i = indices[i$index];
    require(number_0(f, i) > 0 && finite_0(1 / number_0(f, i)), 'Output parameter must be positive and finite');
  }
}

function put(obj, key, value_0){
  obj[key] = isFinite(value_0)?value_0:null;
}

function require(ok, message){
  if (!ok)
    throw toJs(new IllegalArgumentException_0(message));
}

function stopRequested(elements){
  var elm, elm$iterator;
  for (elm$iterator = new ArrayList$1(elements.arrayList); elm$iterator.i < elm$iterator.this$01.array.length;) {
    elm = castTo($next_0(elm$iterator), 4);
    if (instanceOf(elm, 51) && castTo(elm, 51).stopped)
      return true;
  }
  return false;
}

function EngineOutputSupport$EngineDataRecorder(x_0, y_0, x2, y2, st){
  CircuitElm_0.call(this, x_0, y_0, x2, y2, 0);
  this.setDataCount(__parseAndValidateInt($nextToken(st), 10));
}

defineClass(124, 54, {4:1, 54:1, 7:1, 124:1}, EngineOutputSupport$EngineDataRecorder);
_.reset_0 = function reset_21(){
  $reset_3(this);
  this.variableTiming = false;
}
;
_.setDataCount = function setDataCount_0(count){
  $setDataCount(this, count);
  this.times_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, count, 15, 1);
  this.variableTiming = false;
}
;
_.stepFinished = function stepFinished_11(){
  if (this.lastTimeStepCount != sim.timeStepCount) {
    this.times_0[this.dataPtr] = $wnd.Math.max(0, sim.t - sim.timeStep_0);
    this.variableTiming = this.variableTiming | sim.adjustTimeStep;
  }
  $stepFinished(this);
}
;
_.variableTiming = false;
var Lcom_lushprojects_circuitjs1_client_EngineOutputSupport$EngineDataRecorder_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineOutputSupport/EngineDataRecorder', 124);
function $getDisplayText(this$static){
  var entry, i, value_0;
  value_0 = $readInputValue(this$static);
  for (i = 0; i != this$static.entries_0.arrayList.array.length; i++) {
    entry = castTo($get_2(this$static.entries_0, i), 149);
    if (value_0 >= entry.lo && value_0 <= entry.hi)
      return $getText(entry, value_0);
  }
  return '' + value_0;
}

function $parseEntries(this$static){
  var dash, eq, hi, i, k, key, line, lines, lo, val, start_0;
  this$static.entries_0 = new Vector;
  if (this$static.lookupText == null || this$static.lookupText.length == 0)
    return;
  lines = $split(this$static.lookupText, '\n', 0);
  for (i = 0; i != lines.length; i++) {
    line = $trim(lines[i]);
    if (line.length == 0)
      continue;
    eq = $indexOf_0(line, fromCodePoint(61));
    if (eq < 0) {
      continue;
    }
    key = $trim(line.substr(0, eq));
    val = line.substr(eq + 1);
    try {
      dash = (start_0 = 0 , $equals_0(key.substr(0, 2), '0x') || $equals_0(key.substr(0, 2), '0X')?(start_0 = 2):($equals_0(key.substr(0, 2), '0b') || $equals_0(key.substr(0, 2), '0B')) && (start_0 = 2) , $indexOf_1(key, fromCodePoint(45), start_0));
      if (dash >= 0) {
        lo = $parseNumber(key.substr(0, dash));
        hi = $parseNumber(key.substr(dash + 1));
        $add_2(this$static.entries_0, new InstructionDisplayElm$LookupEntry(lo, hi, val));
      }
       else {
        k = $parseNumber(key);
        $add_2(this$static.entries_0, new InstructionDisplayElm$LookupEntry(k, k, val));
      }
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (!instanceOf($e0, 13))
        throw toJs($e0);
    }
  }
}

function $parseNumber(s){
  s = $trim(s);
  if ($equals_0(s.substr(0, 2), '0x') || $equals_0(s.substr(0, 2), '0X'))
    return __parseAndValidateInt(s.substr(2), 16);
  if ($equals_0(s.substr(0, 2), '0b') || $equals_0(s.substr(0, 2), '0B'))
    return __parseAndValidateInt(s.substr(2), 2);
  return __parseAndValidateInt(s, 10);
}

function $readInputValue(this$static){
  var i, value_0;
  value_0 = 0;
  for (i = 0; i != this$static.busWidth; i++)
    this$static.volts[i] > this$static.threshold && (value_0 |= 1 << i);
  return value_0;
}

defineClass(68, 4, $intern_51);
_.dumpXml = function dumpXml_33(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'bw', this.busWidth);
  this.threshold != 2.5 && dumpAttr(elem, 'th', this.threshold);
  this.lookupText != null && this.lookupText.length > 0 && $appendChild(elem, $createTextNode(doc, this.lookupText));
}
;
_.getConnection = function getConnection_20(n1, n2){
  return false;
}
;
_.getPost = function getPost_12(n){
  return new Point_1(this.x_0, this.y_0, n);
}
;
_.getPostCount = function getPostCount_34(){
  return this.busWidth;
}
;
_.getPostWidth = function getPostWidth_3(n){
  return this.busWidth;
}
;
_.getVoltageDiff = function getVoltageDiff_8(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_26(){
  return 0;
}
;
_.getXmlDumpType = function getXmlDumpType_14(){
  return 'ins';
}
;
_.setPoints = function setPoints_29(){
  $setPoints(this);
  this.lead1 = new Point;
}
;
_.busWidth = 0;
_.threshold = 0;
var Lcom_lushprojects_circuitjs1_client_InstructionDisplayElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'InstructionDisplayElm', 68);
function EngineOutputSupport$EngineInstructionDisplay(x_0, y_0, x2, y2, threshold, lookup, bits, grouped){
  CircuitElm.call(this, x_0, y_0);
  this.busWidth = 4;
  this.threshold = 2.5;
  this.entries_0 = new Vector;
  this.lookupText = '0=text0\n1=text1\n0x2-0xF=other ({a})\n';
  $parseEntries(this);
  this.x2 = x2;
  this.y2 = y2;
  this.threshold = threshold;
  this.lookupText = lookup;
  this.busWidth = bits;
  this.grouped = grouped;
  $parseEntries(this);
  $allocNodes(this);
}

defineClass(226, 68, $intern_51, EngineOutputSupport$EngineInstructionDisplay);
_.getPost = function getPost_13(n){
  return this.grouped?new Point_1(this.x_0, this.y_0, n):new Point_0(this.x_0, this.y_0 + 32 * (this.busWidth - 1 - n));
}
;
_.getPostWidth = function getPostWidth_4(n){
  return this.grouped?this.busWidth:1;
}
;
_.grouped = false;
var Lcom_lushprojects_circuitjs1_client_EngineOutputSupport$EngineInstructionDisplay_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'EngineOutputSupport/EngineInstructionDisplay', 226);
function configure_9(old, fresh){
  var a, b;
  if (instanceOf(old, 94)) {
    a = castTo(old, 94);
    b = castTo(fresh, 94);
    a.onresistance = b.onresistance;
    a.offresistance = b.offresistance;
    a.breakdown = b.breakdown;
    a.holdcurrent = b.holdcurrent;
  }
   else if (instanceOf(old, 96)) {
    a = castTo(old, 96);
    b = castTo(fresh, 96);
    a.r_on = b.r_on;
    a.r_off = b.r_off;
    a.totalWidth = b.totalWidth;
    a.mobility = b.mobility;
    a.dopeWidth = $wnd.Math.min(a.dopeWidth, a.totalWidth);
  }
   else if (instanceOf(old, 95)) {
    a = castTo(old, 95);
    b = castTo(fresh, 95);
    a.resistance = b.resistance;
    a.i2t = b.i2t;
  }
   else if (instanceOf(old, 89)) {
    castTo(old, 89).position = castTo(fresh, 89).position;
  }
   else if (instanceOf(old, 90)) {
    a = castTo(old, 90);
    b = castTo(fresh, 90);
    a.r25 = b.r25;
    a.r50 = b.r50;
    a.minTempr = b.minTempr;
    a.maxTempr = b.maxTempr;
    a.position = b.position;
    a.b25100 = b.b25100;
    a.rneg40 = b.rneg40;
  }
}

function construct_9(fields, x_0, y_0, x2, y2, flags, dt){
  var args, count, elm, i, initial, max_0, min_0, mobility, off, on, position, r25, r50, tokens, type_0, width_0;
  type_0 = fields[0];
  switch (type_0) {
    case '175':
      count = 6;
      break;
    case '374':
      count = 8;
      break;
    case '187':
    case '404':
      count = 10;
      break;
    case '350':
    case 'm':
      count = 12;
      break;
    default:return null;
  }
  require_0(fields.length == count && flags == 0, 'Invalid passive model format');
  require_0(x_0 == x2 && y_0 == 32 && y2 == 64, 'Invalid passive model geometry');
  args = '';
  for (i = 6; i < fields.length; i++)
    args += fields[i] + ' ';
  tokens = new StringTokenizer(args);
  switch (type_0) {
    case '175':
      return new TunnelDiodeElm(x_0, y_0, x2, y2, flags);
    case '187':
      {
        on = positive_1(fields, 6);
        off = positive_1(fields, 7);
        positive_1(fields, 8);
        require_0(off >= on && number_1(fields, 9) >= 0, 'Invalid spark gap resistance or holding current');
        return new SparkGapElm(x_0, y_0, x2, y2, flags, tokens);
      }

    case 'm':
      {
        on = positive_1(fields, 6);
        off = positive_1(fields, 7);
        width_0 = positive_1(fields, 9);
        initial = number_1(fields, 8);
        mobility = number_1(fields, 10);
        require_0(off >= on && initial >= 0 && initial <= width_0 && mobility >= 0 && !isNaN(dt * mobility * on / width_0) && !(!isNaN(dt * mobility * on / width_0) && !isFinite(dt * mobility * on / width_0)) && $equals_0(fields[11], '0'), 'Invalid memristor resistance, width, or mobility');
        return new MemristorElm(x_0, y_0, x2, y2, flags, tokens);
      }

    case '404':
      positive_1(fields, 6);
      positive_1(fields, 7);
      require_0($equals_0(fields[8], '0') && $equals_0(fields[9], 'false'), 'Invalid initial fuse state');
      return new FuseElm(x_0, y_0, x2, y2, flags, tokens);
    case '374':
      {
        position = number_1(fields, 6);
        require_0(position >= 0 && position <= 1 && $equals_0(fields[7], 'Light'), 'Invalid light sensor position');
        return new LDRElm(x_0, y_0, x2, y2, flags, tokens);
      }

    default:{
        r25 = positive_1(fields, 6);
        r50 = positive_1(fields, 7);
        min_0 = number_1(fields, 8);
        max_0 = number_1(fields, 9);
        position = number_1(fields, 10);
        require_0(r25 > r50 && min_0 > -273.15 && max_0 > min_0 && !isNaN(max_0 - min_0) && !(!isNaN(max_0 - min_0) && !isFinite(max_0 - min_0)) && position >= 0 && position <= 1 && $equals_0(fields[11], 'Temperature'), 'Invalid thermistor resistance or temperature range');
        elm = new ThermistorNTCElm(x_0, y_0, x2, y2, flags, tokens);
        require_0($calcResistance_0(elm, toDouble_0(fromDouble_0($wnd.Math.round(max_0)))) > 0 && elm.resistance > 0, 'Thermistor resistance must remain positive across its temperature range');
        return elm;
      }

  }
}

function number_1(fields, index_0){
  var value_0;
  value_0 = __parseAndValidateDouble(fields[index_0]);
  require_0(!isNaN(value_0) && !(!isNaN(value_0) && !isFinite(value_0)), 'Non-finite passive parameter');
  return value_0;
}

function positive_1(fields, index_0){
  var value_0;
  value_0 = number_1(fields, index_0);
  require_0(value_0 > 0 && !isNaN(1 / value_0) && !(!isNaN(1 / value_0) && !isFinite(1 / value_0)), 'Expected positive passive parameter');
  return value_0;
}

function require_0(ok, message){
  if (!ok)
    throw toJs(new IllegalArgumentException_0(message));
}

function $create(name_0){
  switch (name_0) {
    case 'ResistorElm':
      return new ResistorElm;
    case 'CapacitorElm':
      return new CapacitorElm;
    case 'InductorElm':
      return new InductorElm;
    case 'NTransistorElm':
    case 'TransistorElm':
      return new NTransistorElm;
    case 'PTransistorElm':
      return new PTransistorElm;
    case 'DiodeElm':
      return new DiodeElm;
    case 'OpAmpElm':
      return new OpAmpElm;
    case 'CurrentElm':
      return new CurrentElm;
    case 'VoltageElm':
      return new DCVoltageElm;
    case 'RailElm':
      return new RailElm;
    case 'GroundElm':
      return new GroundElm;
    case 'AnalogSwitchElm':
      return new AnalogSwitchElm;
    case 'VCVSElm':
      return new VCVSElm;
    case 'VCCSElm':
      return new VCCSElm;
    case 'CCVSElm':
      return new CCVSElm;
    case 'CCCSElm':
      return new CCCSElm;
    default:return null;
  }
}

function $create_0(name_0, flags, st){
  switch (name_0) {
    case 'ResistorElm':
      return new ResistorElm_0(0, 0, 0, 0, flags, st);
    case 'CapacitorElm':
      return new CapacitorElm_0(0, 0, 0, 0, flags, st);
    case 'InductorElm':
      return new InductorElm_0(0, 0, 0, 0, flags, st);
    case 'TransistorElm':
      return new TransistorElm(0, 0, 0, 0, flags, st);
    case 'DiodeElm':
      return new DiodeElm_0(0, 0, 0, 0, flags, st);
    case 'OpAmpElm':
      return new OpAmpElm_0(0, 0, 0, 0, flags, st);
    case 'CurrentElm':
      return new CurrentElm_0(0, 0, 0, 0, flags, st);
    case 'VoltageElm':
      return new VoltageElm_0(0, 0, 0, 0, flags, st);
    case 'RailElm':
      return new RailElm_0(0, 0, 0, 0, flags, st);
    case 'GroundElm':
      return new GroundElm_0(0, 0, 0, 0, flags, st);
    case 'AnalogSwitchElm':
      return new AnalogSwitchElm_0(0, 0, 0, 0, flags, st);
    case 'VCVSElm':
      return new VCVSElm_0(0, 0, 0, 0, flags, st);
    case 'VCCSElm':
      return new VCCSElm_0(0, 0, 0, 0, flags, st);
    case 'CCVSElm':
      return new CCVSElm_0(0, 0, 0, 0, flags, st);
    case 'CCCSElm':
      return new CCCSElm_0(0, 0, 0, 0, flags, st);
    default:return null;
  }
}

function configure_10(current, fresh){
  var oldCoilIndex, previousVoltages;
  oldCoilIndex = current.nCoil1;
  current.model = fresh.model;
  if (oldCoilIndex != 3 * (!current.model?1:current.model.poleCount)) {
    previousVoltages = current.volts;
    $setupPoles_0(current);
    $allocNodes(current);
    arraycopy(previousVoltages, 0, current.volts, 0, $wnd.Math.min(oldCoilIndex, current.nCoil1));
    arraycopy(previousVoltages, oldCoilIndex, current.volts, current.nCoil1, 3);
  }
  $setup_1(current.ind, current.model.inductance, current.coilCurrent, 2);
}

function construct_10(fields, x_0, y_0, x2, y2, flags, dt){
  var model, poles, position, relay;
  require(fields.length == 16 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32 && (flags == 0 || flags == 16), 'Invalid relay record geometry or flags');
  poles = __parseAndValidateInt(fields[6], 10);
  position = __parseAndValidateInt(fields[15], 10);
  require(poles >= 1 && poles <= 4 && position >= 0 && position <= 2, 'Invalid relay pole count or position');
  positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 9, 10, 11, 12, 13]));
  model = new RelayModel;
  model.poleCount = poles;
  model.inductance = number_0(fields, 7);
  model.r_on = number_0(fields, 9);
  model.r_off = number_0(fields, 10);
  model.onCurrent = number_0(fields, 11);
  model.coilR = number_0(fields, 12);
  model.offCurrent = number_0(fields, 13);
  model.switchingTime = number_0(fields, 14);
  model.coilStyle = 1;
  model.pulldown = flags == 16;
  require(model.switchingTime >= 0 && (model.switchingTime == 0 || finite_0(dt / model.switchingTime)) && finite_0(dt / model.inductance), 'Invalid relay time constants');
  relay = new RelayElm(x_0, y_0);
  relay.x2 = x2;
  relay.y2 = y2;
  relay.flags = flags;
  relay.model = model;
  relay.coilCurrent = number_0(fields, 8);
  relay.d_position = relay.i_position = position;
  relay.i_position == 1 && (relay.onState = true);
  relay.i_position == 2 && (relay.d_position = 0.5);
  relay.ind = new Inductor(sim);
  $setup_1(relay.ind, relay.model.inductance, relay.coilCurrent, 2);
  $setupPoles_0(relay);
  $allocNodes(relay);
  return relay;
}

function configure_11(old, fresh){
  var a, b;
  if (instanceOf(old, 97)) {
    a = castTo(old, 97);
    b = castTo(fresh, 97);
    a.triggerI = b.triggerI;
    a.holdingI = b.holdingI;
    a.gresistance = b.gresistance;
  }
   else if (instanceOf(old, 98)) {
    a = castTo(old, 98);
    b = castTo(fresh, 98);
    a.onresistance = b.onresistance;
    a.offresistance = b.offresistance;
    a.breakdown = b.breakdown;
    a.holdcurrent = b.holdcurrent;
  }
   else if (instanceOf(old, 100)) {
    a = castTo(old, 100);
    b = castTo(fresh, 100);
    a.triggerI = b.triggerI;
    a.holdingI = b.holdingI;
    a.cresistance = b.cresistance;
  }
   else if (instanceOf(old, 101)) {
    castTo(old, 101).baseCapacitance = castTo(fresh, 101).baseCapacitance;
  }
   else if (instanceOf(old, 139)) {
    a = castTo(old, 139);
    b = castTo(fresh, 139);
    a.mu = b.mu;
    a.kg1 = b.kg1;
  }
}

function construct_11(fields, x_0, y_0, x2, y2, flags, dt){
  var args, diac, i, scr, three, tokens, triac, triode, type_0, varactor;
  type_0 = fields[0];
  scr = $equals_0(type_0, '177');
  diac = $equals_0(type_0, '203');
  triac = $equals_0(type_0, '206');
  varactor = $equals_0(type_0, '176');
  triode = $equals_0(type_0, '173');
  if (!(scr || diac || triac || varactor || triode))
    return null;
  require(fields.length == (scr?11:diac || triac?10:8) && flags == (scr?1:triode?2:0), 'Invalid semiconductor model format');
  three = scr || triac || triode;
  require(y_0 == 32 && (three?x2 - x_0 == 64 && y2 == 32:x_0 == x2 && y2 == 64), 'Invalid semiconductor model geometry');
  args = '';
  for (i = 6; i < fields.length; i++)
    args += fields[i] + ' ';
  tokens = new StringTokenizer(args);
  if (scr) {
    require($equals_0(fields[6], '0') && $equals_0(fields[7], '0'), 'Invalid initial SCR state');
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [8, 9, 10]));
    return new SCRElm(x_0, y_0, x2, y2, flags, tokens);
  }
  if (diac) {
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7, 8]));
    require(number_0(fields, 7) >= number_0(fields, 6) && number_0(fields, 9) >= 0, 'Invalid DIAC resistance or holding current');
    return new DiacElm(x_0, y_0, x2, y2, flags, tokens);
  }
  if (triac) {
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7, 8]));
    require($equals_0(fields[9], 'false'), 'Invalid initial TRIAC state');
    return new TriacElm(x_0, y_0, x2, y2, flags, tokens);
  }
  if (varactor) {
    require($equals_0(fields[6], '0'), 'Invalid initial varactor bias');
    positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7]));
    require(finite_0(dt / number_0(fields, 7)), 'Invalid varactor companion resistance');
    return new VaractorElm(x_0, y_0, x2, y2, flags, tokens);
  }
  positive_0(fields, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 7]));
  return new TriodeElm(x_0, y_0, x2, y2, flags, tokens);
}

function configure_12(old, fresh){
  var a, b;
  if (instanceOf(old, 93)) {
    a = castTo(old, 93);
    b = castTo(fresh, 93);
    a.minF = b.minF;
    a.maxF = b.maxF;
    a.maxV = b.maxV;
    a.sweepTime = b.sweepTime;
    a.savedTimeStep = NaN;
  }
   else if (instanceOf(old, 138)) {
    a = castTo(old, 138);
    b = castTo(fresh, 138);
    a.carrierfreq = b.carrierfreq;
    a.signalfreq = b.signalfreq;
    a.maxVoltage = b.maxVoltage;
  }
   else if (instanceOf(old, 60)) {
    a = castTo(old, 60);
    b = castTo(fresh, 60);
    a.carrierfreq = b.carrierfreq;
    a.signalfreq = b.signalfreq;
    a.maxVoltage = b.maxVoltage;
    a.deviation = b.deviation;
  }
   else if (instanceOf(old, 103)) {
    a = castTo(old, 103);
    b = castTo(fresh, 103);
    a.slewRate = b.slewRate;
    a.lowerTrigger = b.lowerTrigger;
    a.upperTrigger = b.upperTrigger;
    a.logicOnLevel = b.logicOnLevel;
    a.logicOffLevel = b.logicOffLevel;
  }
}

function construct_12(fields, x_0, y_0, x2, y2, flags, dt){
  var am, amplitude, antenna, first, fm, fourth, high, low, lower, multiplier, noise, offset, parameters, peak, ratio, schmitt, second, slew, sweep, tokens, tokens0, type_0, upper;
  type_0 = fields[0];
  sweep = $equals_0(type_0, '170');
  am = $equals_0(type_0, '200');
  fm = $equals_0(type_0, '201');
  antenna = $equals_0(type_0, 'A');
  noise = $equals_0(type_0, 'R') && fields.length > 6 && $equals_0(fields[6], '6');
  schmitt = $equals_0(type_0, '182') || $equals_0(type_0, '183');
  if (!(sweep || am || fm || antenna || noise || schmitt))
    return null;
  require_1(x_0 == x2 && y_0 == 32 && y2 == 64, 'Invalid signal model geometry');
  require_1(sweep?flags >= 0 && flags <= 3:flags == 0, 'Invalid signal model flags');
  if (antenna) {
    require_1(fields.length == 6, 'Antenna has no configurable parameters');
    return new AntennaElm(x_0, y_0, x2, y2, flags, new StringTokenizer('1 40 5 0 0 0.5'));
  }
  if (noise) {
    require_1(fields.length == 12 && $equals_0(fields[7], '40') && $equals_0(fields[10], '0') && $equals_0(fields[11], '0.5'), 'Invalid noise waveform format');
    amplitude = number_2(fields, 8);
    offset = number_2(fields, 9);
    require_1(amplitude >= 0 && !isNaN(offset + amplitude) && !(!isNaN(offset + amplitude) && !isFinite(offset + amplitude)) && !isNaN(offset - amplitude) && !(!isNaN(offset - amplitude) && !isFinite(offset - amplitude)), 'Invalid noise amplitude or offset');
    return new NoiseElm(x_0, y_0, x2, y2, flags, new StringTokenizer('6 40 ' + fields[8] + ' ' + fields[9] + ' 0 0.5'));
  }
  if (schmitt) {
    require_1(fields.length == 11, 'Expected five Schmitt trigger parameters');
    slew = number_2(fields, 6);
    lower = number_2(fields, 7);
    upper = number_2(fields, 8);
    high = number_2(fields, 9);
    low = number_2(fields, 10);
    require_1(slew > 0 && lower < upper && low < high && !isNaN(high - low) && !(!isNaN(high - low) && !isFinite(high - low)), 'Schmitt trigger requires positive slew rate and ordered thresholds and output levels');
    tokens0 = new StringTokenizer(fields[6] + ' ' + fields[7] + ' ' + fields[8] + ' ' + fields[9] + ' ' + fields[10]);
    return $equals_0(type_0, '182')?new SchmittElm(x_0, y_0, x2, y2, flags, tokens0):new InvertingSchmittElm(x_0, y_0, x2, y2, flags, tokens0);
  }
  require_1(fields.length == (am?9:10), 'Invalid signal generator field count');
  first = number_2(fields, 6);
  second = number_2(fields, 7);
  peak = number_2(fields, 8);
  require_1(first >= 0 && !isNaN($intern_19 * first) && !(!isNaN($intern_19 * first) && !isFinite($intern_19 * first)), 'Invalid signal frequency');
  require_1(second >= 0 && !isNaN($intern_19 * second) && !(!isNaN($intern_19 * second) && !isFinite($intern_19 * second)), 'Invalid signal frequency');
  require_1(peak >= 0, 'Expected nonnegative peak voltage');
  parameters = fields[6] + ' ' + fields[7] + ' ' + fields[8];
  if (am)
    return new AMElm(x_0, y_0, x2, y2, flags, new StringTokenizer(parameters));
  fourth = number_2(fields, 9);
  tokens = new StringTokenizer(parameters + ' ' + fields[9]);
  if (fm) {
    require_1(fourth >= 0, 'Expected nonnegative frequency deviation');
    require_1(first + fourth >= 0 && !isNaN($intern_19 * (first + fourth)) && !(!isNaN($intern_19 * (first + fourth)) && !isFinite($intern_19 * (first + fourth))), 'Invalid signal frequency');
    return new FMElm(x_0, y_0, x2, y2, flags, tokens);
  }
  require_1(first > 0 && second >= first && fourth >= dt, 'Invalid sweep range or duration');
  if ((flags & 1) != 0) {
    ratio = second / first;
    multiplier = $wnd.Math.pow(ratio, dt / fourth);
    require_1(!isNaN(ratio) && !(!isNaN(ratio) && !isFinite(ratio)) && !isNaN(multiplier * second) && !(!isNaN(multiplier * second) && !isFinite(multiplier * second)), 'Invalid logarithmic sweep rate');
  }
   else {
    require_1(!isNaN(dt * (second - first) / fourth + second) && !(!isNaN(dt * (second - first) / fourth + second) && !isFinite(dt * (second - first) / fourth + second)), 'Invalid linear sweep rate');
  }
  return new SweepElm(x_0, y_0, x2, y2, flags, tokens);
}

function number_2(fields, index_0){
  var value_0;
  value_0 = __parseAndValidateDouble(fields[index_0]);
  require_1(!isNaN(value_0) && !(!isNaN(value_0) && !isFinite(value_0)), 'Non-finite signal parameter');
  return value_0;
}

function require_1(ok, message){
  if (!ok)
    throw toJs(new IllegalArgumentException_0(message));
}

function construct_13(f, x_0, y_0, x2, y2, flags){
  var args, count, cross, dpdt, elm, group, label_0, mbb, pos, resistance, spdt, spst, tokens, type_0;
  type_0 = f[0];
  spst = $equals_0(type_0, 's');
  spdt = $equals_0(type_0, 'S');
  dpdt = $equals_0(type_0, '429');
  mbb = $equals_0(type_0, '416');
  cross = $equals_0(type_0, '430');
  if (!(spst || spdt || dpdt || mbb || cross))
    return null;
  if (f.length == (spst?8:spdt?10:9))
    return null;
  require(f.length == (spst || cross?10:spdt?12:11) && flags >= 0 && flags <= 3, 'Invalid switch format');
  require($equals_0(f[7], 'true') || $equals_0(f[7], 'false'), 'Invalid momentary state');
  resistance = number_0(f, 8);
  require(resistance >= 0 && (resistance == 0 || !isNaN(1 / resistance) && !(!isNaN(1 / resistance) && !isFinite(1 / resistance))), 'Invalid switch resistance');
  label_0 = decode(f[9]);
  require(label_0.length <= 80, 'Switch label too long');
  pos = integer_0(f, 6, 0, mbb?3:spdt?9:1);
  count = 2;
  group = 0;
  if (spdt) {
    group = integer_0(f, 10, 0, $intern_48);
    count = integer_0(f, 11, 2, 10);
    require(pos < ((flags & 1) != 0 && count == 2?3:count) && !(count > 2 && $equals_0(f[7], 'true')), 'Invalid switch throws or position');
  }
  dpdt && (count = integer_0(f, 10, 1, 8));
  mbb && (group = integer_0(f, 10, 0, $intern_48));
  args = f[6] + ' ' + f[7] + (label_0.length == 0?'':' ' + escape_0(label_0));
  label_0.length > 0 && (flags |= 4);
  spdt && (args += ' ' + group + ' ' + count);
  dpdt && (args += ' ' + count);
  mbb && (args += ' ' + group);
  tokens = new StringTokenizer(args);
  elm = spst?new SwitchElm(x_0, y_0, x2, y2, flags, tokens):spdt?new Switch2Elm(x_0, y_0, x2, y2, flags, tokens):dpdt?new DPDTSwitchElm(x_0, y_0, x2, y2, flags, tokens):cross?new CrossSwitchElm(x_0, y_0, x2, y2, flags, tokens):new MBBSwitchElm(x_0, y_0, x2, y2, flags, tokens);
  elm.resistance = resistance;
  $allocNodes(elm);
  return elm;
}

function construct_14(f, x_0, y_0, x2, y2, flags){
  var i, i0, m, name_0, v, v0, v1, v2, value_0, values;
  if (!$equals_0(f[0], 't') || f.length == 10)
    return null;
  require(f.length == 11 || f.length == 31, 'Invalid transistor model format');
  require(flags >= 0 && flags <= 3 && x2 - x_0 == 64 && y_0 == 32 && y2 == 32 && ($equals_0(f[6], '1') || $equals_0(f[6], '-1')) && $equals_0(f[7], '0') && $equals_0(f[8], '0'), 'Invalid transistor format');
  positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [9]));
  createModelMap_1();
  name_0 = f[10];
  if ($equals_0(name_0, 'custom')) {
    require(f.length == 31, 'Invalid custom transistor field count');
    for (i0 = 11; i0 < 31; i0++) {
      value_0 = number_0(f, i0);
      require(value_0 >= 0 && (value_0 == 0 || !isNaN(1 / value_0) && !(!isNaN(1 / value_0) && !isFinite(1 / value_0))), 'Invalid transistor model value');
    }
    positive_0(f, stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [11, 12, 17, 18, 20, 22, 24, 25, 27, 28]));
    values = '';
    for (i = 11; i < 31; i++)
      values += ':' + f[i];
    name_0 = '~react-bjt' + values;
    m = new TransistorModel_1(number_0(f, 11));
    m.name_0 = name_0;
    m.betaR = number_0(f, 12);
    m.invEarlyVoltF = (v0 = number_0(f, 13) , v0 == 0?0:1 / v0);
    m.invEarlyVoltR = (v1 = number_0(f, 14) , v1 == 0?0:1 / v1);
    m.invRollOffF = (v2 = number_0(f, 15) , v2 == 0?0:1 / v2);
    m.invRollOffR = (v = number_0(f, 16) , v == 0?0:1 / v);
    m.emissionCoeffF = number_0(f, 17);
    m.emissionCoeffR = number_0(f, 18);
    m.BEleakCur = number_0(f, 19);
    m.leakBEemissionCoeff = number_0(f, 20);
    m.BCleakCur = number_0(f, 21);
    m.leakBCemissionCoeff = number_0(f, 22);
    m.junctionCapBE = number_0(f, 23);
    m.junctionPotBE = number_0(f, 24);
    m.junctionExpBE = number_0(f, 25);
    m.junctionCapBC = number_0(f, 26);
    m.junctionPotBC = number_0(f, 27);
    m.junctionExpBC = number_0(f, 28);
    m.transitTimeF = number_0(f, 29);
    m.transitTimeR = number_0(f, 30);
    $putStringValue(modelMap_2, name_0, m);
  }
   else 
    require(f.length == 11 && ($equals_0(name_0, 'default') || $equals_0(name_0, 'spice-default')), 'Unknown transistor model');
  return new TransistorElm(x_0, y_0, x2, y2, flags, new StringTokenizer(f[6] + ' 0 0 ' + f[9] + ' ' + name_0));
}

function $eval(this$static, es){
  var i, left, right, x_0;
  left = null;
  right = null;
  if (!!this$static.children && this$static.children.arrayList.array.length > 0) {
    left = castTo($firstElement(this$static.children), 16);
    this$static.children.arrayList.array.length == 2 && (right = castTo($lastElement(this$static.children), 16));
  }
  switch (this$static.type_0) {
    case 1:
      return $eval(left, es) + $eval(right, es);
    case 2:
      return $eval(left, es) - $eval(right, es);
    case 7:
      return $eval(left, es) * $eval(right, es);
    case 8:
      return $eval(left, es) / $eval(right, es);
    case 9:
      return $wnd.Math.pow($eval(left, es), $eval(right, es));
    case 33:
      return $eval(left, es) != 0 || $eval(right, es) != 0?1:0;
    case 34:
      return $eval(left, es) != 0 && $eval(right, es) != 0?1:0;
    case 35:
      return $eval(left, es) == $eval(right, es)?1:0;
    case 40:
      return $eval(left, es) != $eval(right, es)?1:0;
    case 36:
      return $eval(left, es) <= $eval(right, es)?1:0;
    case 37:
      return $eval(left, es) >= $eval(right, es)?1:0;
    case 38:
      return $eval(left, es) < $eval(right, es)?1:0;
    case 39:
      return $eval(left, es) > $eval(right, es)?1:0;
    case 32:
      return $eval(castTo($get_2(this$static.children, $eval(left, es) != 0?1:2), 16), es);
    case 10:
      return -$eval(left, es);
    case 41:
      return $eval(left, es) == 0?1:0;
    case 6:
      return this$static.value_0;
    case 3:
      return es.t;
    case 11:
      return $wnd.Math.sin($eval(left, es));
    case 12:
      return $wnd.Math.cos($eval(left, es));
    case 13:
      return $wnd.Math.abs($eval(left, es));
    case 14:
      return $wnd.Math.exp($eval(left, es));
    case 15:
      return $wnd.Math.log($eval(left, es));
    case 16:
      return $wnd.Math.sqrt($eval(left, es));
    case 17:
      return $wnd.Math.tan($eval(left, es));
    case 44:
      return $wnd.Math.asin($eval(left, es));
    case 45:
      return $wnd.Math.acos($eval(left, es));
    case 46:
      return $wnd.Math.atan($eval(left, es));
    case 47:
      return sinh($eval(left, es));
    case 48:
      return cosh($eval(left, es));
    case 49:
      return tanh($eval(left, es));
    case 50:
      return round_int($eval(left, es)) & round_int($eval(right, es));
    case 51:
      return round_int($eval(left, es)) | round_int($eval(right, es));
    case 52:
      return round_int($eval(left, es)) >> round_int($eval(right, es));
    case 42:
      return $wnd.Math.floor($eval(left, es));
    case 43:
      return $wnd.Math.ceil($eval(left, es));
    case 20:
      {
        x_0 = $eval(left, es);
        for (i = 1; i < this$static.children.arrayList.array.length; i++)
          x_0 = $wnd.Math.min(x_0, $eval(castTo($get_2(this$static.children, i), 16), es));
        return x_0;
      }

    case 19:
      {
        x_0 = $eval(left, es);
        for (i = 1; i < this$static.children.arrayList.array.length; i++)
          x_0 = $wnd.Math.max(x_0, $eval(castTo($get_2(this$static.children, i), 16), es));
        return x_0;
      }

    case 21:
      return $wnd.Math.min($wnd.Math.max($eval(left, es), $eval(castTo($get_2(this$static.children, 1), 16), es)), $eval(castTo($get_2(this$static.children, 2), 16), es));
    case 26:
      {
        x_0 = $eval(left, es);
        if (!right)
          return x_0 < 0?0:1;
        return x_0 > $eval(right, es)?0:x_0 < 0?0:1;
      }

    case 27:
      {
        x_0 = $eval(left, es);
        return $eval(castTo($get_2(this$static.children, x_0 > 0?2:1), 16), es);
      }

    case 23:
      {
        x_0 = $posmod($eval(left, es)) / $intern_24;
        return x_0 < 1?-1 + x_0 * 2:3 - x_0 * 2;
      }

    case 24:
      {
        x_0 = $posmod($eval(left, es)) / $intern_24;
        return x_0 - 1;
      }

    case 25:
      return $eval(left, es) % $eval(right, es);
    case 22:
      return $pwl(es, this$static.children);
    case 28:
      return $wnd.Math.pow($wnd.Math.abs($eval(left, es)), $eval(right, es));
    case 29:
      {
        x_0 = $eval(left, es);
        if (x_0 < 0)
          return -$wnd.Math.pow(-x_0, $eval(right, es));
        return $wnd.Math.pow(x_0, $eval(right, es));
      }

    case 30:
      return es.lastOutput;
    case 31:
      return theSim.timeStep_0;
    default:if (this$static.type_0 >= 73)
        return es.lastValues[this$static.type_0 - 73];
      if (this$static.type_0 >= 63)
        return (es.values_0[this$static.type_0 - 63] - es.lastValues[this$static.type_0 - 63]) / theSim.timeStep_0;
      if (this$static.type_0 >= 53)
        return es.values_0[this$static.type_0 - 53];
      console.log('unknown\n');
  }
  return 0;
}

function $posmod(x_0){
  x_0 %= $intern_19;
  return x_0 >= 0?x_0:x_0 + $intern_19;
}

function $pwl(es, args){
  var i, x_0, x0, x1, y0, y1;
  x_0 = $eval((checkArrayElementIndex(0, args.arrayList.array.length) , castTo($get_0(args.arrayList, 0), 16)), es);
  x0 = $eval((checkArrayElementIndex(1, args.arrayList.array.length) , castTo($get_0(args.arrayList, 1), 16)), es);
  y0 = $eval((checkArrayElementIndex(2, args.arrayList.array.length) , castTo($get_0(args.arrayList, 2), 16)), es);
  if (x_0 < x0)
    return y0;
  x1 = $eval((checkArrayElementIndex(3, args.arrayList.array.length) , castTo($get_0(args.arrayList, 3), 16)), es);
  y1 = $eval((checkArrayElementIndex(4, args.arrayList.array.length) , castTo($get_0(args.arrayList, 4), 16)), es);
  i = 5;
  while (true) {
    if (x_0 < x1)
      return y0 + (x_0 - x0) * (y1 - y0) / (x1 - x0);
    if (i + 1 >= args.arrayList.array.length)
      break;
    x0 = x1;
    y0 = y1;
    x1 = $eval((checkArrayElementIndex(i, args.arrayList.array.length) , castTo($get_0(args.arrayList, i), 16)), es);
    y1 = $eval((checkArrayElementIndex(i + 1, args.arrayList.array.length) , castTo($get_0(args.arrayList, i + 1), 16)), es);
    i += 2;
  }
  return y1;
}

function Expr(v){
  this.type_0 = v;
}

function Expr_0(vv){
  this.type_0 = 6;
  this.value_0 = vv;
}

function Expr_1(e1, e2, v){
  this.children = new Vector;
  $add_2(this.children, e1);
  !!e2 && $add_2(this.children, e2);
  this.type_0 = v;
}

defineClass(16, 1, {16:1}, Expr, Expr_0, Expr_1);
_.type_0 = 0;
_.value_0 = 0;
var Lcom_lushprojects_circuitjs1_client_Expr_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Expr', 16);
function $getToken(this$static){
  var c, i;
  while (this$static.pos < this$static.tlen && $charAt(this$static.text_0, this$static.pos) == 32)
    ++this$static.pos;
  if (this$static.pos == this$static.tlen) {
    this$static.token = '';
    return;
  }
  i = this$static.pos;
  c = $charAt(this$static.text_0, i);
  if (c >= 48 && c <= 57 || c == 46) {
    for (i = this$static.pos; i != this$static.tlen; i++) {
      if ($charAt(this$static.text_0, i) == 101 || $charAt(this$static.text_0, i) == 69) {
        ++i;
        i < this$static.tlen && ($charAt(this$static.text_0, i) == 43 || $charAt(this$static.text_0, i) == 45) && ++i;
      }
      if (!($charAt(this$static.text_0, i) >= 48 && $charAt(this$static.text_0, i) <= 57 || $charAt(this$static.text_0, i) == 46))
        break;
    }
  }
   else if (c >= 97 && c <= 122) {
    for (i = this$static.pos; i != this$static.tlen; i++) {
      if (!($charAt(this$static.text_0, i) >= 97 && $charAt(this$static.text_0, i) <= 122))
        break;
    }
  }
   else {
    ++i;
    i < this$static.tlen && ($charAt(this$static.text_0, i) == c && (c == 124 || c == 38 || c == 60 || c == 62 || c == 61)?++i:(c == 60 || c == 62 || c == 33) && $charAt(this$static.text_0, i) == 61 && ++i);
  }
  this$static.token = $substring_0(this$static.text_0, this$static.pos, i);
  this$static.pos = i;
}

function $parse_0(this$static){
  var e, e2, e3, ret;
  e = $parseOr(this$static);
  if ($skip(this$static, '?')) {
    e2 = $parseOr(this$static);
    $skip(this$static, ':') || $setError(this$static, 'expected :, got ' + this$static.token);
    e3 = $parse_0(this$static);
    ret = new Expr_1(e, e2, 32);
    $add_2(ret.children, e3);
    return ret;
  }
  return e;
}

function $parseAdd(this$static){
  var e;
  e = $parseMult(this$static);
  while (true) {
    if ($skip(this$static, '+'))
      e = new Expr_1(e, $parseMult(this$static), 1);
    else if ($skip(this$static, '-'))
      e = new Expr_1(e, $parseMult(this$static), 2);
    else 
      break;
  }
  return e;
}

function $parseAnd(this$static){
  var e;
  e = $parseBitOr(this$static);
  while ($skip(this$static, '&&')) {
    e = new Expr_1(e, $parseBitOr(this$static), 34);
  }
  return e;
}

function $parseBitAnd(this$static){
  var e;
  e = $parseEquals(this$static);
  while ($skip(this$static, '&')) {
    e = new Expr_1(e, $parseEquals(this$static), 50);
  }
  return e;
}

function $parseBitOr(this$static){
  var e;
  e = $parseBitAnd(this$static);
  while ($skip(this$static, '|')) {
    e = new Expr_1(e, $parseBitAnd(this$static), 51);
  }
  return e;
}

function $parseCompare(this$static){
  var e;
  e = $parseShift(this$static);
  if ($skip(this$static, '<='))
    return new Expr_1(e, $parseShift(this$static), 36);
  if ($skip(this$static, '>='))
    return new Expr_1(e, $parseShift(this$static), 37);
  if ($skip(this$static, '!='))
    return new Expr_1(e, $parseShift(this$static), 40);
  if ($skip(this$static, '<'))
    return new Expr_1(e, $parseShift(this$static), 38);
  if ($skip(this$static, '>'))
    return new Expr_1(e, $parseShift(this$static), 39);
  return e;
}

function $parseEquals(this$static){
  var e;
  e = $parseCompare(this$static);
  if ($skip(this$static, '=='))
    return new Expr_1(e, $parseCompare(this$static), 35);
  return e;
}

function $parseExpression(this$static){
  var e;
  if (this$static.token.length == 0)
    return new Expr_0(0);
  e = $parse_0(this$static);
  this$static.token.length > 0 && $setError(this$static, 'unexpected token: ' + this$static.token);
  return e;
}

function $parseFunc(this$static, t){
  var e;
  $skip(this$static, '(') || $setError(this$static, 'expected (, got ' + this$static.token);
  e = $parse_0(this$static);
  $skip(this$static, ')') || $setError(this$static, 'expected ), got ' + this$static.token);
  return new Expr_1(e, null, t);
}

function $parseFuncMulti(this$static, t, minArgs, maxArgs){
  var args, e, e1, enext;
  args = 1;
  $skip(this$static, '(') || $setError(this$static, 'expected (, got ' + this$static.token);
  e1 = $parse_0(this$static);
  e = new Expr_1(e1, null, t);
  while ($skip(this$static, ',')) {
    enext = $parse_0(this$static);
    $add_2(e.children, enext);
    ++args;
  }
  $skip(this$static, ')') || $setError(this$static, 'expected ), got ' + this$static.token);
  (args < minArgs || args > maxArgs) && this$static.err == null && (this$static.err = 'bad number of function args: ' + args);
  return e;
}

function $parseMult(this$static){
  var e;
  e = $parseUminus(this$static);
  while (true) {
    if ($skip(this$static, '*'))
      e = new Expr_1(e, $parseUminus(this$static), 7);
    else if ($skip(this$static, '/'))
      e = new Expr_1(e, $parseUminus(this$static), 8);
    else 
      break;
  }
  return e;
}

function $parseOr(this$static){
  var e;
  e = $parseAnd(this$static);
  while ($skip(this$static, '||')) {
    e = new Expr_1(e, $parseAnd(this$static), 33);
  }
  return e;
}

function $parsePow(this$static){
  var e;
  e = $parseTerm(this$static);
  while (true) {
    if ($skip(this$static, '^'))
      e = new Expr_1(e, $parseTerm(this$static), 9);
    else 
      break;
  }
  return e;
}

function $parseShift(this$static){
  var e;
  e = $parseAdd(this$static);
  while ($skip(this$static, '>>')) {
    e = new Expr_1(e, $parseAdd(this$static), 52);
  }
  return e;
}

function $parseTerm(this$static){
  var c, e;
  if ($skip(this$static, '(')) {
    e = $parse_0(this$static);
    $skip(this$static, ')') || $setError(this$static, 'expected ), got ' + this$static.token);
    return e;
  }
  if ($skip(this$static, 't'))
    return new Expr(3);
  if (this$static.token.length == 1) {
    c = $charAt(this$static.token, 0);
    if (c >= 97 && c <= 105) {
      $getToken(this$static);
      return new Expr(53 + (c - 97));
    }
  }
  if ($startsWith(this$static.token, 'last') && this$static.token.length == 5) {
    c = $charAt(this$static.token, 4);
    if (c >= 97 && c <= 105) {
      $getToken(this$static);
      return new Expr(73 + (c - 97));
    }
  }
  if ($endsWith(this$static.token) && $startsWith(this$static.token, 'd') && this$static.token.length == 4) {
    c = $charAt(this$static.token, 1);
    if (c >= 97 && c <= 105) {
      $getToken(this$static);
      return new Expr(63 + (c - 97));
    }
  }
  if ($skip(this$static, 'lastoutput'))
    return new Expr(30);
  if ($skip(this$static, 'timestep'))
    return new Expr(31);
  if ($skip(this$static, 'pi'))
    return new Expr_0($intern_24);
  if ($skip(this$static, 'sin'))
    return $parseFunc(this$static, 11);
  if ($skip(this$static, 'cos'))
    return $parseFunc(this$static, 12);
  if ($skip(this$static, 'asin'))
    return $parseFunc(this$static, 44);
  if ($skip(this$static, 'acos'))
    return $parseFunc(this$static, 45);
  if ($skip(this$static, 'atan'))
    return $parseFunc(this$static, 46);
  if ($skip(this$static, 'sinh'))
    return $parseFunc(this$static, 47);
  if ($skip(this$static, 'cosh'))
    return $parseFunc(this$static, 48);
  if ($skip(this$static, 'tanh'))
    return $parseFunc(this$static, 49);
  if ($skip(this$static, 'abs'))
    return $parseFunc(this$static, 13);
  if ($skip(this$static, 'exp'))
    return $parseFunc(this$static, 14);
  if ($skip(this$static, 'log'))
    return $parseFunc(this$static, 15);
  if ($skip(this$static, 'sqrt'))
    return $parseFunc(this$static, 16);
  if ($skip(this$static, 'tan'))
    return $parseFunc(this$static, 17);
  if ($skip(this$static, 'tri'))
    return $parseFunc(this$static, 23);
  if ($skip(this$static, 'saw'))
    return $parseFunc(this$static, 24);
  if ($skip(this$static, 'floor'))
    return $parseFunc(this$static, 42);
  if ($skip(this$static, 'ceil'))
    return $parseFunc(this$static, 43);
  if ($skip(this$static, 'min'))
    return $parseFuncMulti(this$static, 20, 2, $intern_48);
  if ($skip(this$static, 'max'))
    return $parseFuncMulti(this$static, 19, 2, $intern_48);
  if ($skip(this$static, 'pwl'))
    return $parseFuncMulti(this$static, 22, 2, $intern_48);
  if ($skip(this$static, 'mod'))
    return $parseFuncMulti(this$static, 25, 2, 2);
  if ($skip(this$static, 'step'))
    return $parseFuncMulti(this$static, 26, 1, 2);
  if ($skip(this$static, 'select'))
    return $parseFuncMulti(this$static, 27, 3, 3);
  if ($skip(this$static, 'clamp'))
    return $parseFuncMulti(this$static, 21, 3, 3);
  if ($skip(this$static, 'pwr'))
    return $parseFuncMulti(this$static, 28, 2, 2);
  if ($skip(this$static, 'pwrs'))
    return $parseFuncMulti(this$static, 29, 2, 2);
  try {
    e = new Expr_0($doubleValue(__parseAndValidateDouble(this$static.token)));
    $getToken(this$static);
    return e;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 13)) {
      this$static.token.length == 0?this$static.err == null && (this$static.err = 'unexpected end of input'):$setError(this$static, 'unrecognized token: ' + this$static.token);
      return new Expr_0(0);
    }
     else 
      throw toJs($e0);
  }
}

function $parseUminus(this$static){
  $skip(this$static, '+');
  if ($skip(this$static, '!'))
    return new Expr_1($parseUminus(this$static), null, 41);
  if ($skip(this$static, '-'))
    return new Expr_1($parseUminus(this$static), null, 10);
  return $parsePow(this$static);
}

function $setError(this$static, s){
  this$static.err == null && (this$static.err = s);
}

function $skip(this$static, s){
  if ($compareTo(this$static.token, s) != 0)
    return false;
  $getToken(this$static);
  return true;
}

function ExprParser(s){
  this.text_0 = s.toLowerCase();
  this.tlen = this.text_0.length;
  this.pos = 0;
  this.err = null;
  $getToken(this);
}

defineClass(165, 1, {}, ExprParser);
_.pos = 0;
_.tlen = 0;
var Lcom_lushprojects_circuitjs1_client_ExprParser_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ExprParser', 165);
function $reset_5(this$static){
  var i;
  for (i = 0; i != this$static.values_0.length; i++)
    this$static.lastValues[i] = 0;
  this$static.lastOutput = 0;
}

function $updateLastValues(this$static, lastOut){
  var i;
  this$static.lastOutput = lastOut;
  for (i = 0; i != this$static.values_0.length; i++)
    this$static.lastValues[i] = this$static.values_0[i];
}

function ExprState(){
  this.values_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 9, 15, 1);
  this.lastValues = initUnidimensionalArray(D_classLit, $intern_11, 5, 9, 15, 1);
  this.values_0[4] = 2.718281828459045;
}

defineClass(140, 1, {}, ExprState);
_.lastOutput = 0;
_.t = 0;
var Lcom_lushprojects_circuitjs1_client_ExprState_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ExprState', 140);
function $$init_0(this$static){
}

function ExtListEntry(){
  $$init_0(this);
  this.name_0 = 'gnd';
  this.node = 1;
  this.side = 2;
}

function ExtListEntry_0(s, n, p, sd){
  $$init_0(this);
  this.name_0 = s;
  this.node = n;
  this.pos = p;
  this.side = sd;
}

defineClass(73, 1, {73:1}, ExtListEntry, ExtListEntry_0);
_.busWidth = 1;
_.busZ = 0;
_.node = 0;
_.pos = 0;
_.side = 0;
var Lcom_lushprojects_circuitjs1_client_ExtListEntry_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ExtListEntry', 73);
function FMElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.lasttime = 0;
  this.funcx = 0;
  this.carrierfreq = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.signalfreq = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.maxVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.deviation = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  (this.flags & 2) != 0 && (this.flags &= -3);
  this.freqTimeZero = 0;
}

defineClass(60, 4, {4:1, 7:1, 60:1}, FMElm);
_.doStep = function doStep_25(){
  var deltaT, signalamplitude, w;
  $updateVoltageSource(this.voltSource_0, (deltaT = sim.t - this.lasttime , this.lasttime = sim.t , signalamplitude = $wnd.Math.sin($intern_19 * (sim.t - this.freqTimeZero) * this.signalfreq) , this.funcx += deltaT * (this.carrierfreq + signalamplitude * this.deviation) , w = $intern_19 * this.funcx , $wnd.Math.sin(w) * this.maxVoltage));
}
;
_.dumpXml = function dumpXml_34(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'cf', this.carrierfreq);
  dumpAttr(elem, 'sf', this.signalfreq);
  dumpAttr(elem, 'mv', this.maxVoltage);
  dumpAttr(elem, 'dv', this.deviation);
}
;
_.getDumpType = function getDumpType_43(){
  return 201;
}
;
_.getPostCount = function getPostCount_35(){
  return 1;
}
;
_.getPower = function getPower_5(){
  return -this.volts[0] * this.current_1;
}
;
_.getVoltageDiff = function getVoltageDiff_9(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_27(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_10(n1){
  return true;
}
;
_.reset_0 = function reset_22(){
  this.freqTimeZero = 0;
}
;
_.setPoints = function setPoints_30(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 17 / this.dn);
}
;
_.stamp = function stamp_32(){
  $stampVoltageSource(ground, this.nodes[0], this.voltSource_0);
}
;
_.validate = function validate_10(){
  return $validateRailNode(this, 0);
}
;
_.carrierfreq = 0;
_.deviation = 0;
_.freqTimeZero = 0;
_.funcx = 0;
_.lasttime = 0;
_.maxVoltage = 0;
_.signalfreq = 0;
var Lcom_lushprojects_circuitjs1_client_FMElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'FMElm', 60);
function $checkElm(this$static, n1, ce){
  var c, j, j0, k;
  if (ce == this$static.firstElm)
    return false;
  if (this$static.type_0 == 1) {
    if (instanceOf(ce, 50))
      return false;
  }
  if (this$static.type_0 == 2) {
    if (!(ce.isWireEquivalent() || instanceOf(ce, 20) || instanceOf(ce, 43)))
      return false;
  }
  if (this$static.type_0 == 3 && !ce.isWireEquivalent())
    return false;
  if (this$static.type_0 == 4) {
    if (!(ce.isWireEquivalent() || ce.isIdealCapacitor() || instanceOf(ce, 20)))
      return false;
  }
  if (n1 == ground) {
    for (j0 = 0; j0 != ce.getPostCount(); j0++)
      if (ce.hasGroundConnection(j0) && $findPath(this$static, ce.nodes[j0]))
        return true;
  }
  for (j = 0; j != ce.getPostCount(); j++) {
    if (ce.nodes[j] == n1) {
      if (ce.hasGroundConnection(j) && $findPath(this$static, ground))
        return true;
      if (this$static.type_0 == 1 && instanceOf(ce, 58)) {
        c = ce.getCurrent();
        j == 0 && (c = -c);
        if ($wnd.Math.abs(c - this$static.firstElm.getCurrent()) > 1.0E-10)
          continue;
      }
      for (k = 0; k != ce.getPostCount(); k++) {
        if (j == k)
          continue;
        if (ce.getConnection(j, k) && $findPath(this$static, ce.nodes[k])) {
          return true;
        }
      }
    }
  }
  return false;
}

function $findPath(this$static, n1){
  var ce, cnl, i;
  if (n1 == this$static.dest)
    return true;
  if (this$static.visited[n1.index_0])
    return false;
  this$static.visited[n1.index_0] = true;
  for (i = 0; i != n1.links_0.arrayList.array.length; i++) {
    cnl = castTo($get_2(n1.links_0, i), 31);
    ce = cnl.elm;
    if ($checkElm(this$static, n1, ce))
      return true;
  }
  if (n1 == ground) {
    for (i = 0; i != this$static.sim.nodesWithGroundConnection.arrayList.array.length; i++)
      if ($checkElm(this$static, ground, castTo($get_2(this$static.sim.nodesWithGroundConnection, i), 4)))
        return true;
  }
  return false;
}

function FindPathInfo(type_, elm_, dest_, sim_){
  this.dest = dest_;
  this.type_0 = type_;
  this.firstElm = elm_;
  this.sim = sim_;
  this.visited = initUnidimensionalArray(Z_classLit, $intern_22, 5, this.sim.nodeList.arrayList.array.length, 16, 1);
}

defineClass(40, 1, {}, FindPathInfo);
_.type_0 = 0;
var Lcom_lushprojects_circuitjs1_client_FindPathInfo_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'FindPathInfo', 40);
function Font(){
}

defineClass(154, 1, {}, Font);
var Lcom_lushprojects_circuitjs1_client_Font_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Font', 154);
function $setupPins_7(this$static){
  var bitsY;
  this$static.sizeX = 2;
  bitsY = this$static.bitOrder == 2?1:this$static.bits;
  this$static.sizeY = bitsY * 2 + 1;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.bits * 3 + 2, 0, 1);
  $makeBitPins(this$static, this$static.bits, 0, 2, 0, 'A', false, false, false);
  $makeBitPins(this$static, this$static.bits, bitsY, 2, this$static.bits, 'B', false, false, false);
  $makeBitPins(this$static, this$static.bits, 2, 3, this$static.bits * 2, 'S', true, false, false);
  this$static.carryIn = this$static.bits * 3;
  this$static.carryOut = this$static.bits * 3 + 1;
  this$static.pins[this$static.carryOut] = new ChipElm$Pin(this$static, 0, 3, 'C');
  this$static.pins[this$static.carryOut].output = true;
  this$static.pins[this$static.carryIn] = new ChipElm$Pin(this$static, bitsY * 2, 2, 'Cin');
  $allocNodes(this$static);
}

function FullAdderElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  (this.flags & 2) != 0 || (this.bits = 1);
  $setupPins_7(this);
}

defineClass(206, 10, $intern_18, FullAdderElm);
_.execute_0 = function execute_6(){
  var c, i, v;
  c = this.pins[this.carryIn].value_0?1:0;
  for (i = 0; i != this.bits; i++) {
    v = (this.pins[i].value_0?1:0) + (this.pins[i + this.bits].value_0?1:0) + c;
    c = v > 1?1:0;
    $writeOutput(this, i + this.bits * 2, (v & 1) == 1);
  }
  $writeOutput(this, this.carryOut, c == 1);
}
;
_.getDumpType = function getDumpType_44(){
  return 196;
}
;
_.getPostCount = function getPostCount_36(){
  return this.bits * 3 + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_28(){
  return this.bits + 1;
}
;
_.needsBits = function needsBits_6(){
  return (this.flags & 2) != 0;
}
;
_.setupPins = function setupPins_16(){
  $setupPins_7(this);
}
;
_.carryIn = 0;
_.carryOut = 0;
var Lcom_lushprojects_circuitjs1_client_FullAdderElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'FullAdderElm', 206);
function FuseElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.resistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.i2t = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.heat = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.blown = $booleanValue(($clinit_Boolean() , $equalsIgnoreCase($nextToken(st))));
}

defineClass(95, 4, {4:1, 7:1, 95:1}, FuseElm);
_.calculateCurrent = function calculateCurrent_16(){
  this.current_1 = (this.volts[0] - this.volts[1]) / (this.blown?$intern_49:this.resistance);
}
;
_.doStep = function doStep_26(){
  $stampResistor(this.nodes[0], this.nodes[1], this.blown?$intern_49:this.resistance);
}
;
_.dumpXml = function dumpXml_35(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 're', this.resistance);
  dumpAttr(elem, 'i2', this.i2t);
  dumpAttr(elem, 'he', this.heat);
  dumpAttr_2(elem, 'bl', this.blown);
}
;
_.getDumpType = function getDumpType_45(){
  return 404;
}
;
_.nonLinear_0 = function nonLinear_11(){
  return true;
}
;
_.reset_0 = function reset_23(){
  $reset(this);
  this.heat = 0;
  this.blown = false;
}
;
_.setPoints = function setPoints_31(){
  var llen;
  $setPoints(this);
  llen = (this.flags & 1) != 0?32:16;
  $calcLeads(this, llen);
}
;
_.stamp = function stamp_33(){
}
;
_.startIteration = function startIteration_7(){
  var i;
  i = this.current_1;
  this.heat += i * i * sim.timeStep_0;
  this.heat -= sim.timeStep_0 * this.i2t / 3;
  this.heat < 0 && (this.heat = 0);
  this.heat > this.i2t && (this.blown = true);
}
;
_.blown = false;
_.heat = 0;
_.i2t = 0;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_FuseElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'FuseElm', 95);
function GroundElm(){
  CircuitElm.call(this, 0, 0);
  this.symbolType = 0;
}

function GroundElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  if ($hasMoreTokens(st)) {
    try {
      this.symbolType = __parseAndValidateInt($nextToken(st), 10);
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (!instanceOf($e0, 13))
        throw toJs($e0);
    }
  }
}

defineClass(43, 4, {4:1, 7:1, 43:1}, GroundElm, GroundElm_0);
_.dumpXml = function dumpXml_36(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  this.symbolType != 0 && dumpAttr_0(elem, 'sy', this.symbolType);
}
;
_.getConnectedPost = function getConnectedPost_2(){
  if (firstGround)
    return firstGround;
  firstGround = this.point1;
  return null;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_15(n){
  return -this.current_1;
}
;
_.getDumpType = function getDumpType_46(){
  return 103;
}
;
_.getPostCount = function getPostCount_37(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_10(){
  return 0;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_29(){
  return (this.flags & 1) != 0?1:0;
}
;
_.hasGroundConnection = function hasGroundConnection_11(n1){
  return true;
}
;
_.isRemovableWire = function isRemovableWire_5(){
  return true;
}
;
_.isWireEquivalent = function isWireEquivalent_6(){
  return true;
}
;
_.setCurrent = function setCurrent_7(vs, c){
  this.current_1 = (this.flags & 1) != 0?-c:c;
}
;
_.stamp = function stamp_34(){
  (this.flags & 1) != 0 && $stampVoltageSource_0(ground, this.nodes[0], this.voltSource_0, 0);
}
;
_.symbolType = 0;
var firstGround;
var Lcom_lushprojects_circuitjs1_client_GroundElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'GroundElm', 43);
function GyratorElm(xx, yy){
  CircuitElm.call(this, xx, yy);
  this.gyrResistance = $intern_48;
  this.width_0 = 32;
  this.current_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
  this.curcount = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
}

defineClass(135, 4, {4:1, 7:1, 135:1}, GyratorElm);
_.calculateCurrent = function calculateCurrent_17(){
  var g, v1, v2;
  g = 1 / this.gyrResistance;
  v1 = this.volts[0] - this.volts[2];
  v2 = this.volts[1] - this.volts[3];
  this.current_0[0] = g * v2;
  this.current_0[1] = -g * v1;
}
;
_.getConnection = function getConnection_21(n1, n2){
  if (n1 == 0 && n2 == 2 || n1 == 2 && n2 == 0)
    return true;
  if (n1 == 1 && n2 == 3 || n1 == 3 && n2 == 1)
    return true;
  return false;
}
;
_.getCurrent = function getCurrent_3(){
  return this.current_0[0];
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_16(n){
  if (n < 2)
    return -this.current_0[n];
  return this.current_0[n - 2];
}
;
_.getMatrixConnection = function getMatrixConnection_6(n1, n2){
  return true;
}
;
_.getPost = function getPost_14(n){
  return this.ptEnds[n];
}
;
_.getPostCount = function getPostCount_38(){
  return 4;
}
;
_.reset_0 = function reset_24(){
  this.current_0[0] = this.current_0[1] = this.volts[0] = this.volts[1] = this.volts[2] = this.volts[3] = 0;
  this.curcount[0] = this.curcount[1] = 0;
}
;
_.setPoints = function setPoints_32(){
  var cs, cx, cy, i;
  $setPoints(this);
  (this.flags & 8) != 0?(this.point2.x_0 = this.point1.x_0):(this.point2.y_0 = this.point1.y_0);
  this.ptEnds = $newPointArray(4);
  this.ptStub = $newPointArray(4);
  this.ptEnds[0] = this.point1;
  this.ptEnds[1] = this.point2;
  this.flip = (this.flags & 16) != 0?-1:1;
  $interpPoint_2(this.point1, this.point2, this.ptEnds[2], 0, -this.dsign * this.width_0 * this.flip);
  $interpPoint_2(this.point1, this.point2, this.ptEnds[3], 1, -this.dsign * this.width_0 * this.flip);
  cs = 0.5 - 12 / this.dn;
  for (i = 0; i != 4; i += 2) {
    $interpPoint_1(this.ptEnds[i], this.ptEnds[i + 1], this.ptStub[i], cs);
    $interpPoint_1(this.ptEnds[i + 1], this.ptEnds[i], this.ptStub[i + 1], cs);
  }
  this.boxTL = this.ptStub[0];
  this.boxBR = this.ptStub[3];
  cx = (this.boxTL.x_0 + this.boxBR.x_0) / 2 | 0;
  cy = (this.boxTL.y_0 + this.boxBR.y_0) / 2 | 0;
  if ((this.flags & 8) != 0) {
    this.arrowTail = new Point_0(cx, cy + 6);
    this.arrowHead = new Point_0(cx, cy + 14);
  }
   else {
    this.arrowTail = new Point_0(cx - 8, cy + 8);
    this.arrowHead = new Point_0(cx + 8, cy + 8);
  }
  $calcArrow(this.arrowTail, this.arrowHead, 4, 3);
}
;
_.stamp = function stamp_35(){
  var g;
  g = 1 / this.gyrResistance;
  $stampVCCurrentSource(this.nodes[0], this.nodes[2], this.nodes[1], this.nodes[3], g);
  $stampVCCurrentSource(this.nodes[1], this.nodes[3], this.nodes[0], this.nodes[2], -g);
}
;
_.flip = 0;
_.gyrResistance = 0;
_.width_0 = 0;
var Lcom_lushprojects_circuitjs1_client_GyratorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'GyratorElm', 135);
function HalfAdderElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(205, 10, $intern_18, HalfAdderElm);
_.execute_0 = function execute_7(){
  this.pins[0].value_0 = this.pins[2].value_0 ^ this.pins[3].value_0;
  this.pins[1].value_0 = this.pins[2].value_0 && this.pins[3].value_0;
}
;
_.getDumpType = function getDumpType_47(){
  return 195;
}
;
_.getPostCount = function getPostCount_39(){
  return 4;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_30(){
  return 2;
}
;
_.setupPins = function setupPins_17(){
  this.sizeX = 2;
  this.sizeY = 2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 4, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 3, 'S');
  this.pins[0].output = true;
  this.pins[1] = new ChipElm$Pin(this, 1, 3, 'C');
  this.pins[1].output = true;
  this.pins[2] = new ChipElm$Pin(this, 0, 2, 'A');
  this.pins[3] = new ChipElm$Pin(this, 1, 2, 'B');
}
;
var Lcom_lushprojects_circuitjs1_client_HalfAdderElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'HalfAdderElm', 205);
function $calcEffectiveInductance(this$static, i){
  var ratio;
  if (this$static.saturationCurrent <= 0)
    return this$static.inductance;
  ratio = i / this$static.saturationCurrent;
  return this$static.inductance / (1 + ratio * ratio);
}

function $calculateCurrent_1(this$static, voltdiff){
  this$static.compResistance > 0 && (this$static.current_0 = voltdiff / this$static.compResistance + this$static.curSourceValue);
  return this$static.current_0;
}

function $doStep_1(this$static){
  this$static.saturationCurrent > 0 && $stampConductance(this$static.nodes[0], this$static.nodes[1], 1 / this$static.compResistance);
  $stampCurrentSource(this$static.nodes[0], this$static.nodes[1], this$static.curSourceValue);
}

function $reset_6(this$static){
  this$static.curSourceValue = this$static.current_0 = 0;
}

function $resetTo(this$static, c){
  this$static.curSourceValue = this$static.current_0 = c;
}

function $setup_1(this$static, ic, cr, f){
  this$static.inductance = ic;
  this$static.current_0 = cr;
  this$static.flags = f;
}

function $setup_2(this$static, ic, cr, f, isat){
  $setup_1(this$static, ic, cr, f);
  this$static.saturationCurrent = isat;
}

function $stamp_3(this$static, n0, n1){
  this$static.nodes[0] = n0;
  this$static.nodes[1] = n1;
  if (this$static.saturationCurrent > 0)
  ;
  else {
    (this$static.flags & 2) == 0?(this$static.compResistance = 2 * this$static.inductance / this$static.sim.timeStep_0):(this$static.compResistance = this$static.inductance / this$static.sim.timeStep_0);
    $stampResistor(this$static.nodes[0], this$static.nodes[1], this$static.compResistance);
  }
}

function $startIteration_0(this$static, voltdiff){
  var lEff;
  if (this$static.saturationCurrent > 0) {
    lEff = $calcEffectiveInductance(this$static, this$static.current_0);
    (this$static.flags & 2) == 0?(this$static.compResistance = 2 * lEff / this$static.sim.timeStep_0):(this$static.compResistance = lEff / this$static.sim.timeStep_0);
  }
  (this$static.flags & 2) == 0?(this$static.curSourceValue = voltdiff / this$static.compResistance + this$static.current_0):(this$static.curSourceValue = this$static.current_0);
}

function Inductor(s){
  this.sim = s;
  this.nodes = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_CircuitNode_2_classLit, $intern_10, 27, 2, 0, 1);
}

defineClass(102, 1, {}, Inductor);
_.compResistance = 0;
_.curSourceValue = 0;
_.current_0 = 0;
_.flags = 0;
_.inductance = 0;
_.saturationCurrent = 0;
var Lcom_lushprojects_circuitjs1_client_Inductor_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Inductor', 102);
function $reset_7(this$static){
  this$static.volts[0] = this$static.volts[1] = 0;
  this$static.current_1 = this$static.initialCurrent;
  $resetTo(this$static.ind, this$static.initialCurrent);
}

function $setInductance(this$static, l){
  this$static.inductance = l;
  $setup_2(this$static.ind, this$static.inductance, this$static.current_1, this$static.flags, this$static.saturationCurrent);
}

function InductorElm(){
  CircuitElm.call(this, 0, 0);
  this.ind = new Inductor(sim);
  this.inductance = 1;
  $setup_2(this.ind, this.inductance, this.current_1, this.flags, this.saturationCurrent);
}

function InductorElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.ind = new Inductor(sim);
  this.inductance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.current_1 = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  try {
    this.initialCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.saturationCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $setup_2(this.ind, this.inductance, this.current_1, this.flags, this.saturationCurrent);
}

defineClass(58, 4, {4:1, 7:1, 58:1}, InductorElm, InductorElm_0);
_.calculateCurrent = function calculateCurrent_18(){
  var voltdiff;
  voltdiff = this.volts[0] - this.volts[1];
  this.current_1 = $calculateCurrent_1(this.ind, voltdiff);
}
;
_.doStep = function doStep_27(){
  $doStep_1(this.ind);
}
;
_.dumpXml = function dumpXml_37(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'l', this.inductance);
  dumpAttr(elem, 'ic', this.initialCurrent);
  this.saturationCurrent != 0 && dumpAttr(elem, 'isat', this.saturationCurrent);
}
;
_.getDumpType = function getDumpType_48(){
  return 108;
}
;
_.nonLinear_0 = function nonLinear_12(){
  return this.ind.saturationCurrent > 0;
}
;
_.reset_0 = function reset_25(){
  $reset_7(this);
}
;
_.setPoints = function setPoints_33(){
  $setPoints(this);
  $calcLeads(this, 32);
}
;
_.stamp = function stamp_36(){
  $stamp_3(this.ind, this.nodes[0], this.nodes[1]);
}
;
_.startIteration = function startIteration_8(){
  $startIteration_0(this.ind, this.volts[0] - this.volts[1]);
}
;
_.validate = function validate_11(){
  var fpi;
  fpi = new FindPathInfo(1, this, this.nodes[1], sim);
  $findPath(fpi, this.nodes[0]) || $reset_7(this);
  return true;
}
;
_.inductance = 0;
_.initialCurrent = 0;
_.saturationCurrent = 0;
var Lcom_lushprojects_circuitjs1_client_InductorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'InductorElm', 58);
function $getText(this$static, value_0){
  var close_0, ep, es, expr, exprStr, intResult, open_0, pos, result, sb;
  sb = new StringBuilder;
  pos = 0;
  while (pos < this$static.template.length) {
    open_0 = $indexOf(this$static.template, 123, pos);
    if (open_0 < 0) {
      $append_2(sb, $substring(this$static.template, pos));
      break;
    }
    $append_2(sb, $substring_0(this$static.template, pos, open_0));
    close_0 = $indexOf(this$static.template, 125, open_0);
    if (close_0 < 0) {
      $append_2(sb, $substring(this$static.template, open_0));
      break;
    }
    exprStr = $substring_0(this$static.template, open_0 + 1, close_0);
    try {
      ep = new ExprParser(exprStr);
      expr = $parseExpression(ep);
      if (ep.err == null) {
        es = new ExprState;
        es.values_0[0] = value_0;
        result = $eval(expr, es);
        intResult = round_int(result);
        result == intResult?(sb.string += intResult , sb):(sb.string += result , sb);
      }
       else {
        console.log('ep.got error: ' + exprStr);
        sb.string += '{' + exprStr + '}';
      }
    }
     catch ($e0) {
      $e0 = toJava($e0);
      if (instanceOf($e0, 13)) {
        sb.string += '{' + exprStr + '}';
      }
       else 
        throw toJs($e0);
    }
    pos = close_0 + 1;
  }
  return sb.string;
}

function InstructionDisplayElm$LookupEntry(lo, hi, template){
  this.lo = lo;
  this.hi = hi;
  this.template = template;
}

defineClass(149, 1, {149:1}, InstructionDisplayElm$LookupEntry);
_.hi = 0;
_.lo = 0;
var Lcom_lushprojects_circuitjs1_client_InstructionDisplayElm$LookupEntry_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'InstructionDisplayElm/LookupEntry', 149);
function InverterElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.slewRate = 0.5;
  this.highVoltage = 5;
  try {
    this.slewRate = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.highVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(119, 4, {4:1, 7:1, 119:1}, InverterElm);
_.doStep = function doStep_28(){
  var maxStep, out;
  out = this.volts[0] > this.highVoltage * 0.5?0:this.highVoltage;
  maxStep = this.slewRate * sim.timeStep_0 * $intern_49;
  out = $wnd.Math.max($wnd.Math.min(this.lastOutputVoltage + maxStep, out), this.lastOutputVoltage - maxStep);
  $updateVoltageSource(this.voltSource_0, out);
}
;
_.dumpXml = function dumpXml_38(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'sl', this.slewRate);
  dumpAttr(elem, 'hi', this.highVoltage);
}
;
_.getConnection = function getConnection_22(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_17(n){
  if (n == 1)
    return this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_49(){
  return 73;
}
;
_.getVoltageDiff = function getVoltageDiff_11(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_31(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_12(n1){
  return n1 == 1;
}
;
_.setHighVoltage = function setHighVoltage_4(hv){
  this.highVoltage = hv;
}
;
_.setPoints = function setPoints_34(){
  var triPoints, ww;
  $setPoints(this);
  ww = 16;
  16 > this.dn / 2 && (ww = round_int(this.dn / 2));
  this.lead1 = $interpPoint(this.point1, this.point2, 0.5 - ww / this.dn);
  this.lead2 = $interpPoint(this.point1, this.point2, 0.5 + (ww + 2) / this.dn);
  $interpPoint(this.point1, this.point2, 0.5 + (ww - 2) / this.dn);
  triPoints = $newPointArray(3);
  $interpPoint2(this.lead1, this.lead2, triPoints[0], triPoints[1], 0, 16);
  triPoints[2] = $interpPoint(this.point1, this.point2, 0.5 + (ww - 5) / this.dn);
  $createPolygon_1(triPoints);
  $setBbox_0(this, this.point1, this.point2, 16);
}
;
_.stamp = function stamp_37(){
  $stampVoltageSource(ground, this.nodes[1], this.voltSource_0);
}
;
_.startIteration = function startIteration_9(){
  this.lastOutputVoltage = this.volts[1];
}
;
_.validate = function validate_12(){
  return $validateRailNode(this, 1);
}
;
_.highVoltage = 0;
_.lastOutputVoltage = 0;
_.slewRate = 0;
var Lcom_lushprojects_circuitjs1_client_InverterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'InverterElm', 119);
function $setPoints_9(this$static){
  var triPoints, ww;
  $setPoints(this$static);
  ww = 16;
  16 > this$static.dn / 2 && (ww = round_int(this$static.dn / 2));
  this$static.lead1 = $interpPoint(this$static.point1, this$static.point2, 0.5 - ww / this$static.dn);
  this$static.lead2 = $interpPoint(this$static.point1, this$static.point2, 0.5 + (ww + 2) / this$static.dn);
  $interpPoint(this$static.point1, this$static.point2, 0.5 + (ww - 2) / this$static.dn);
  triPoints = $newPointArray(3);
  $interpPoint2(this$static.lead1, this$static.lead2, triPoints[0], triPoints[1], 0, 16);
  triPoints[2] = $interpPoint(this$static.point1, this$static.point2, 0.5 + (ww - 5) / this$static.dn);
  $createPolygon_1(triPoints);
  $getSchmittPolygon(this$static, 1, 0.30000001192092896);
  $setBbox_0(this$static, this$static.point1, this$static.point2, 16);
}

function InvertingSchmittElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.slewRate = 0.5;
  this.lowerTrigger = 1.66;
  this.upperTrigger = 3.33;
  this.logicOnLevel = 5;
  this.logicOffLevel = 0;
  try {
    this.slewRate = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.lowerTrigger = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.upperTrigger = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.logicOnLevel = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.logicOffLevel = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(103, 4, $intern_52, InvertingSchmittElm);
_.doStep = function doStep_29(){
  var maxStep, out, v0;
  v0 = this.volts[1];
  if (this.state) {
    if (this.volts[0] > this.upperTrigger) {
      this.state = false;
      out = this.logicOffLevel;
    }
     else {
      out = this.logicOnLevel;
    }
  }
   else {
    if (this.volts[0] < this.lowerTrigger) {
      this.state = true;
      out = this.logicOnLevel;
    }
     else {
      out = this.logicOffLevel;
    }
  }
  maxStep = this.slewRate * sim.timeStep_0 * $intern_49;
  out = $wnd.Math.max($wnd.Math.min(v0 + maxStep, out), v0 - maxStep);
  $updateVoltageSource(this.voltSource_0, out);
}
;
_.dumpXml = function dumpXml_39(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'slr', this.slewRate);
  dumpAttr(elem, 'lt', this.lowerTrigger);
  dumpAttr(elem, 'ut', this.upperTrigger);
  dumpAttr(elem, 'lon', this.logicOnLevel);
  dumpAttr(elem, 'loff', this.logicOffLevel);
}
;
_.getConnection = function getConnection_23(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_18(n){
  if (n == 1)
    return this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_50(){
  return 183;
}
;
_.getVoltageDiff = function getVoltageDiff_12(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_32(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_13(n1){
  return n1 == 1;
}
;
_.setPoints = function setPoints_35(){
  $setPoints_9(this);
}
;
_.stamp = function stamp_38(){
  $stampVoltageSource(ground, this.nodes[1], this.voltSource_0);
}
;
_.logicOffLevel = 0;
_.logicOnLevel = 0;
_.lowerTrigger = 0;
_.slewRate = 0;
_.state = false;
_.upperTrigger = 0;
var Lcom_lushprojects_circuitjs1_client_InvertingSchmittElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'InvertingSchmittElm', 103);
function JKFlipFlopElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.pins[4].value_0 = !this.pins[3].value_0;
  this.justLoaded = true;
}

defineClass(208, 10, $intern_18, JKFlipFlopElm);
_.execute_0 = function execute_8(){
  var q, transition;
  if (this.justLoaded) {
    this.justLoaded = false;
    return;
  }
  (this.flags & 4) != 0?(transition = this.pins[1].value_0 && !this.lastClock):(transition = !this.pins[1].value_0 && this.lastClock);
  if (transition) {
    q = this.pins[3].value_0;
    this.pins[0].value_0?this.pins[2].value_0?(q = !q):(q = true):this.pins[2].value_0 && (q = false);
    this.pins[3].output || (console.log('pin 3 is not an output!') , undefined);
    this.pins[3].value_0 = q;
  }
  this.lastClock = this.pins[1].value_0;
  (this.flags & 2) != 0 && this.pins[5].value_0 != ((this.flags & 8) != 0) && (this.pins[3].output || (console.log('pin 3 is not an output!') , undefined) , this.pins[3].value_0 = false);
  $writeOutput(this, 4, !this.pins[3].value_0);
}
;
_.getDumpType = function getDumpType_51(){
  return 156;
}
;
_.getPostCount = function getPostCount_40(){
  return 5 + ((this.flags & 2) != 0?1:0);
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_33(){
  return 2;
}
;
_.setupPins = function setupPins_18(){
  this.sizeX = 2;
  this.sizeY = 3;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 5 + ((this.flags & 2) != 0?1:0), 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'J');
  this.pins[1] = new ChipElm$Pin(this, 1, 2, '');
  this.pins[1].clock = true;
  this.pins[2] = new ChipElm$Pin(this, 2, 2, 'K');
  this.pins[3] = new ChipElm$Pin(this, 0, 3, 'Q');
  this.pins[3].output = this.pins[3].state = true;
  this.pins[4] = new ChipElm$Pin(this, 2, 3, 'Q');
  this.pins[4].output = true;
  (this.flags & 2) != 0 && (this.pins[5] = new ChipElm$Pin(this, 1, 3, 'R'));
}
;
_.justLoaded = false;
var Lcom_lushprojects_circuitjs1_client_JKFlipFlopElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'JKFlipFlopElm', 208);
function $$init_1(this$static){
  this$static.FLAG_PNP = 1;
  this$static.FLAG_DIGITAL = 4;
  this$static.FLAG_FLIP = 8;
  this$static.FLAG_HIDE_BULK = 16;
  this$static.FLAG_BODY_DIODE = 32;
  this$static.FLAG_BODY_TERMINAL = 64;
  this$static.FLAG_SHOW_BODY_DIODE = 128;
  this$static.FLAGS_GLOBAL = this$static.FLAG_HIDE_BULK | this$static.FLAG_DIGITAL | this$static.FLAG_SHOW_BODY_DIODE;
  this$static.gm = 0;
}

function $calculate(this$static, finished){
  var Gds, drain, ids0, realvds, realvgs, rs, source, vds, vgs, vs;
  if (finished)
    vs = this$static.volts;
  else {
    vs = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
    vs[0] = this$static.volts[0];
    vs[1] = this$static.volts[1];
    vs[2] = this$static.volts[2];
    vs[1] > this$static.lastv1 + 0.5 && (vs[1] = this$static.lastv1 + 0.5);
    vs[1] < this$static.lastv1 - 0.5 && (vs[1] = this$static.lastv1 - 0.5);
    vs[2] > this$static.lastv2 + 0.5 && (vs[2] = this$static.lastv2 + 0.5);
    vs[2] < this$static.lastv2 - 0.5 && (vs[2] = this$static.lastv2 - 0.5);
  }
  source = 1;
  drain = 2;
  if (this$static.pnp * vs[1] > this$static.pnp * vs[2]) {
    source = 2;
    drain = 1;
  }
  vgs = vs[0] - vs[source];
  vds = vs[drain] - vs[source];
  !finished && ($nonConvergence(this$static, this$static.lastv1, vs[1]) || $nonConvergence(this$static, this$static.lastv2, vs[2]) || $nonConvergence(this$static, this$static.lastv0, vs[0])) && (sim.converged = false);
  this$static.lastv0 = vs[0];
  this$static.lastv1 = vs[1];
  this$static.lastv2 = vs[2];
  realvgs = vgs;
  realvds = vds;
  vgs *= this$static.pnp;
  vds *= this$static.pnp;
  this$static.ids = 0;
  this$static.gm = 0;
  if (vgs < this$static.vt) {
    Gds = $intern_43;
    this$static.ids = vds * $intern_43;
  }
   else if (vds < vgs - this$static.vt) {
    this$static.ids = this$static.beta_0 * ((vgs - this$static.vt) * vds - vds * vds * 0.5);
    this$static.gm = this$static.beta_0 * vds;
    Gds = this$static.beta_0 * (vgs - vds - this$static.vt);
  }
   else {
    this$static.gm = this$static.beta_0 * (vgs - this$static.vt);
    Gds = $intern_43;
    this$static.ids = 0.5 * this$static.beta_0 * (vgs - this$static.vt) * (vgs - this$static.vt) + (vds - (vgs - this$static.vt)) * $intern_43;
  }
  if ((this$static.flags & this$static.FLAG_BODY_DIODE) != 0 && this$static.showBulk()) {
    $doStep_0(this$static.diodeB1, this$static.pnp * (this$static.volts[this$static.bodyTerminal] - this$static.volts[1]));
    this$static.diodeCurrent1 = $calculateCurrent_0(this$static.diodeB1, this$static.pnp * (this$static.volts[this$static.bodyTerminal] - this$static.volts[1])) * this$static.pnp;
    $doStep_0(this$static.diodeB2, this$static.pnp * (this$static.volts[this$static.bodyTerminal] - this$static.volts[2]));
    this$static.diodeCurrent2 = $calculateCurrent_0(this$static.diodeB2, this$static.pnp * (this$static.volts[this$static.bodyTerminal] - this$static.volts[2])) * this$static.pnp;
  }
   else 
    this$static.diodeCurrent1 = this$static.diodeCurrent2 = 0;
  ids0 = this$static.ids;
  (source == 2 && this$static.pnp == 1 || source == 1 && this$static.pnp == -1) && (this$static.ids = -this$static.ids);
  if (finished)
    return;
  rs = -this$static.pnp * ids0 + Gds * realvds + this$static.gm * realvgs;
  $stampMatrix(this$static.nodes[drain], this$static.nodes[drain], Gds);
  $stampMatrix(this$static.nodes[drain], this$static.nodes[source], -Gds - this$static.gm);
  $stampMatrix(this$static.nodes[drain], this$static.nodes[0], this$static.gm);
  $stampMatrix(this$static.nodes[source], this$static.nodes[drain], -Gds);
  $stampMatrix(this$static.nodes[source], this$static.nodes[source], Gds + this$static.gm);
  $stampMatrix(this$static.nodes[source], this$static.nodes[0], -this$static.gm);
  $stampRightSide(this$static.nodes[drain], rs);
  $stampRightSide(this$static.nodes[source], -rs);
}

function $nonConvergence(this$static, last, now_0){
  var diff;
  diff = $wnd.Math.abs(last - now_0);
  this$static.beta_0 > 1 && (diff *= 100);
  if (diff < $intern_32)
    return false;
  if (sim.subIterations > 10 && diff < $wnd.Math.abs(now_0) * $intern_28)
    return false;
  if (sim.subIterations > 100 && diff < $intern_32 + (sim.subIterations - 100) * $intern_53)
    return false;
  return true;
}

function $reset_8(this$static){
  this$static.lastv1 = this$static.lastv2 = this$static.volts[0] = this$static.volts[1] = this$static.volts[2] = 0;
  this$static.diodeB1.lastvoltdiff = 0;
  this$static.diodeB2.lastvoltdiff = 0;
  (this$static.flags & this$static.FLAG_BODY_DIODE) != 0 && this$static.showBulk() && (this$static.volts[this$static.bodyTerminal] = 0);
}

function $setPoints_10(this$static){
  var a1, a2, b1, b2, dist, dp1, dp2, hs2, pa;
  $setPoints(this$static);
  this$static.flags &= ~this$static.FLAGS_GLOBAL;
  this$static.flags |= globalFlags;
  hs2 = 16 * this$static.dsign;
  (this$static.flags & this$static.FLAG_FLIP) != 0 && (hs2 = -hs2);
  this$static.src_0 = $newPointArray(3);
  this$static.drn = $newPointArray(3);
  $interpPoint2(this$static.point1, this$static.point2, this$static.src_0[0], this$static.drn[0], 1, -hs2);
  $interpPoint2(this$static.point1, this$static.point2, this$static.src_0[1], this$static.drn[1], 1 - 22 / this$static.dn, -hs2);
  $interpPoint2(this$static.point1, this$static.point2, this$static.src_0[2], this$static.drn[2], 1 - 22 / this$static.dn, -hs2 * 4 / 3 | 0);
  this$static.gate = $newPointArray(3);
  $interpPoint2(this$static.point1, this$static.point2, this$static.gate[0], this$static.gate[2], 1 - 28 / this$static.dn, hs2 / 2 | 0);
  $interpPoint_1(this$static.gate[0], this$static.gate[2], this$static.gate[1], 0.5);
  if (this$static.showBulk()) {
    this$static.body_0 = $newPointArray(2);
    $interpPoint_1(this$static.src_0[0], this$static.drn[0], this$static.body_0[0], 0.5);
    $interpPoint_1(this$static.src_0[1], this$static.drn[1], this$static.body_0[1], 0.5);
  }
  if ((this$static.flags & this$static.FLAG_DIGITAL) != 0) {
    if (this$static.pnp == -1) {
      $interpPoint_1(this$static.point1, this$static.point2, this$static.gate[1], 1 - 36 / this$static.dn);
      dist = this$static.dsign < 0?32:31;
      $interpPoint(this$static.point1, this$static.point2, 1 - dist / this$static.dn);
    }
  }
   else {
    this$static.pnp == 1?this$static.showBulk()?$calcArrow(this$static.body_0[0], this$static.body_0[1], 12, 5):$calcArrow(this$static.src_0[1], this$static.src_0[0], 10, 4):this$static.showBulk()?$calcArrow(this$static.body_0[1], this$static.body_0[0], 12, 5):$calcArrow(this$static.drn[0], this$static.drn[1], 12, 5);
  }
  if ((this$static.flags & this$static.FLAG_SHOW_BODY_DIODE) != 0 && (this$static.flags & this$static.FLAG_BODY_DIODE) != 0 && this$static.showBulk()) {
    pa = $newPointArray(2);
    if ((this$static.flags & this$static.FLAG_BODY_TERMINAL) != 0 && (this$static.flags & this$static.FLAG_BODY_DIODE) != 0 && this$static.showBulk()) {
      this$static.bodyDiodeCathode = $newPointArray(2);
      this$static.bodyDiodeCathode2 = $newPointArray(2);
      a1 = this$static.pnp == 1?this$static.body_0[0]:this$static.src_0[0];
      b1 = this$static.pnp == 1?this$static.src_0[0]:this$static.body_0[0];
      dp1 = $interpPoint(a1, b1, 0.3);
      dp2 = $interpPoint(a1, b1, 0.7);
      $interpPoint2(dp1, dp2, pa[0], pa[1], 0, 3);
      $interpPoint2(dp1, dp2, this$static.bodyDiodeCathode[0], this$static.bodyDiodeCathode[1], 1, 3);
      $createPolygon(pa[0], pa[1], dp2);
      pa = $newPointArray(2);
      a2 = this$static.pnp == 1?this$static.body_0[0]:this$static.drn[0];
      b2 = this$static.pnp == 1?this$static.drn[0]:this$static.body_0[0];
      dp1 = $interpPoint(a2, b2, 0.3);
      dp2 = $interpPoint(a2, b2, 0.7);
      $interpPoint2(dp1, dp2, pa[0], pa[1], 0, 3);
      $interpPoint2(dp1, dp2, this$static.bodyDiodeCathode2[0], this$static.bodyDiodeCathode2[1], 1, 3);
      $createPolygon(pa[0], pa[1], dp2);
    }
     else {
      this$static.bodyDiodeCathode = $newPointArray(2);
      this$static.bodyDiodeLeads = $newPointArray(4);
      dp1 = $interpPoint_0(this$static.src_0[0], this$static.drn[0], 0.3125, -hs2);
      dp2 = $interpPoint_0(this$static.src_0[0], this$static.drn[0], 0.6875, -hs2);
      $interpPoint2(dp1, dp2, pa[0], pa[1], 0, 6);
      $interpPoint2(dp1, dp2, this$static.bodyDiodeCathode[0], this$static.bodyDiodeCathode[1], 1, 6);
      $createPolygon(pa[0], pa[1], dp2);
      this$static.bodyDiodeLeads[0] = $interpPoint_0(this$static.src_0[0], this$static.drn[0], 0, -hs2);
      this$static.bodyDiodeLeads[1] = dp1;
      this$static.bodyDiodeLeads[2] = dp2;
      this$static.bodyDiodeLeads[3] = $interpPoint_0(this$static.src_0[0], this$static.drn[0], 1, -hs2);
    }
  }
}

function $setupDiodes(this$static){
  this$static.diodeB1 = new Diode(sim);
  $setup(this$static.diodeB1, getModelWithName_1('default'));
  this$static.diodeB2 = new Diode(sim);
  $setup(this$static.diodeB2, getModelWithName_1('default'));
}

function $stamp_4(this$static){
  (this$static.flags & this$static.FLAG_BODY_TERMINAL) != 0 && (this$static.flags & this$static.FLAG_BODY_DIODE) != 0 && this$static.showBulk()?(this$static.bodyTerminal = 3):(this$static.bodyTerminal = this$static.pnp == -1?2:1);
  if ((this$static.flags & this$static.FLAG_BODY_DIODE) != 0 && this$static.showBulk()) {
    if (this$static.pnp == -1) {
      $stamp_0(this$static.diodeB1, this$static.nodes[1], this$static.nodes[this$static.bodyTerminal]);
      $stamp_0(this$static.diodeB2, this$static.nodes[2], this$static.nodes[this$static.bodyTerminal]);
    }
     else {
      $stamp_0(this$static.diodeB1, this$static.nodes[this$static.bodyTerminal], this$static.nodes[1]);
      $stamp_0(this$static.diodeB2, this$static.nodes[this$static.bodyTerminal], this$static.nodes[2]);
    }
  }
}

function MosfetElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  $$init_1(this);
  this.pnp = (f & this.FLAG_PNP) != 0?-1:1;
  $setupDiodes(this);
  this.vt = this.getDefaultThreshold();
  this.beta_0 = this.getBackwardCompatibilityBeta();
  try {
    this.vt = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.beta_0 = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  globalFlags = this.flags & this.FLAGS_GLOBAL;
  $allocNodes(this);
}

function MosfetElm_0(){
  CircuitElm.call(this, 0, 0);
  $$init_1(this);
  this.pnp = 1;
  this.flags = 0;
  this.flags |= this.FLAG_BODY_DIODE;
  $setupDiodes(this);
  this.beta_0 = this.getDefaultBeta();
  this.vt = this.getDefaultThreshold();
}

defineClass(46, 4, $intern_54, MosfetElm);
_.doStep = function doStep_30(){
  $calculate(this, false);
}
;
_.dumpXml = function dumpXml_40(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'vt', this.vt);
  dumpAttr(elem, 'be', this.beta_0);
}
;
_.getBackwardCompatibilityBeta = function getBackwardCompatibilityBeta(){
  return 0.02;
}
;
_.getConnection = function getConnection_24(n1, n2){
  return !(n1 == 0 || n2 == 0);
}
;
_.getCurrent = function getCurrent_4(){
  return this.ids;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_19(n){
  if (n == 0)
    return 0;
  if (n == 3)
    return -this.diodeCurrent1 - this.diodeCurrent2;
  if (n == 1)
    return this.ids + this.diodeCurrent1;
  return -this.ids + this.diodeCurrent2;
}
;
_.getDefaultBeta = function getDefaultBeta(){
  return lastBeta == 0?this.getBackwardCompatibilityBeta():lastBeta;
}
;
_.getDefaultThreshold = function getDefaultThreshold(){
  return 1.5;
}
;
_.getDumpType = function getDumpType_52(){
  return 102;
}
;
_.getMatrixConnection = function getMatrixConnection_7(n1, n2){
  return true;
}
;
_.getPost = function getPost_15(n){
  return n == 0?this.point1:n == 1?this.src_0[0]:n == 2?this.drn[0]:this.body_0[0];
}
;
_.getPostCount = function getPostCount_41(){
  return (this.flags & this.FLAG_BODY_TERMINAL) != 0 && (this.flags & this.FLAG_BODY_DIODE) != 0 && this.showBulk()?4:3;
}
;
_.getPower = function getPower_6(){
  return this.ids * (this.volts[2] - this.volts[1]) - this.diodeCurrent1 * (this.volts[1] - this.volts[this.bodyTerminal]) - this.diodeCurrent2 * (this.volts[2] - this.volts[this.bodyTerminal]);
}
;
_.getVoltageDiff = function getVoltageDiff_13(){
  return this.volts[2] - this.volts[1];
}
;
_.nonLinear_0 = function nonLinear_13(){
  return true;
}
;
_.reset_0 = function reset_26(){
  $reset_8(this);
}
;
_.setPoints = function setPoints_36(){
  $setPoints_10(this);
}
;
_.showBulk = function showBulk(){
  return (this.flags & (this.FLAG_DIGITAL | this.FLAG_HIDE_BULK)) == 0;
}
;
_.stamp = function stamp_39(){
  $stamp_4(this);
}
;
_.stepFinished = function stepFinished_12(){
  $calculate(this, true);
  this.bodyTerminal == 1 && (this.diodeCurrent1 = -this.diodeCurrent2);
  this.bodyTerminal == 2 && (this.diodeCurrent2 = -this.diodeCurrent1);
}
;
_.FLAGS_GLOBAL = 0;
_.FLAG_BODY_DIODE = 0;
_.FLAG_BODY_TERMINAL = 0;
_.FLAG_DIGITAL = 0;
_.FLAG_FLIP = 0;
_.FLAG_HIDE_BULK = 0;
_.FLAG_PNP = 0;
_.FLAG_SHOW_BODY_DIODE = 0;
_.beta_0 = 0;
_.bodyTerminal = 0;
_.diodeCurrent1 = 0;
_.diodeCurrent2 = 0;
_.gm = 0;
_.ids = 0;
_.lastv0 = 0;
_.lastv1 = 0;
_.lastv2 = 0;
_.pnp = 0;
_.vt = 0;
var globalFlags = 0, lastBeta = 0;
var Lcom_lushprojects_circuitjs1_client_MosfetElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'MosfetElm', 46);
function JfetElm(xa, ya, xb, yb, f, st){
  MosfetElm.call(this, xa, ya, xb, yb, f, st);
  this.diode = new Diode(sim);
  $setup(this.diode, getModelWithName_1('default'));
}

defineClass(175, 46, $intern_54, JfetElm);
_.calculateCurrent = function calculateCurrent_19(){
  this.gateCurrent = this.pnp * $calculateCurrent_0(this.diode, this.pnp * (this.volts[0] - this.volts[1]));
}
;
_.doStep = function doStep_31(){
  $calculate(this, false);
  $doStep_0(this.diode, this.pnp * (this.volts[0] - this.volts[1]));
}
;
_.getBackwardCompatibilityBeta = function getBackwardCompatibilityBeta_0(){
  return 0.00125;
}
;
_.getConnection = function getConnection_25(n1, n2){
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_20(n){
  if (n == 0)
    return -this.gateCurrent;
  if (n == 1)
    return this.gateCurrent + this.ids;
  return -this.ids;
}
;
_.getDefaultBeta = function getDefaultBeta_0(){
  return 0.00125;
}
;
_.getDefaultThreshold = function getDefaultThreshold_0(){
  return -4;
}
;
_.getDumpType = function getDumpType_53(){
  return 106;
}
;
_.reset_0 = function reset_27(){
  $reset_8(this);
  this.diode.lastvoltdiff = 0;
}
;
_.setPoints = function setPoints_37(){
  var hs2, ra, x_0;
  $setPoints_10(this);
  hs2 = 16 * this.dsign;
  this.src_0 = $newPointArray(3);
  this.drn = $newPointArray(3);
  $interpPoint2(this.point1, this.point2, this.src_0[0], this.drn[0], 1, -hs2);
  $interpPoint2(this.point1, this.point2, this.src_0[1], this.drn[1], 1, -hs2 / 2 | 0);
  $interpPoint2(this.point1, this.point2, this.src_0[2], this.drn[2], 1 - 10 / this.dn, -hs2 / 2 | 0);
  this.gatePt = $interpPoint(this.point1, this.point2, 1 - 14 / this.dn);
  ra = $newPointArray(4);
  $interpPoint2(this.point1, this.point2, ra[0], ra[1], 1 - 13 / this.dn, 16);
  $interpPoint2(this.point1, this.point2, ra[2], ra[3], 1 - 10 / this.dn, 16);
  $createPolygon_0(ra[0], ra[1], ra[3], ra[2]);
  if (this.pnp == -1) {
    x_0 = $interpPoint(this.gatePt, this.point1, 18 / this.dn);
    $calcArrow(this.gatePt, x_0, 8, 3);
  }
   else 
    $calcArrow(this.point1, this.gatePt, 8, 3);
}
;
_.showBulk = function showBulk_0(){
  return false;
}
;
_.stamp = function stamp_40(){
  $stamp_4(this);
  this.pnp < 0?$stamp_0(this.diode, this.nodes[1], this.nodes[0]):$stamp_0(this.diode, this.nodes[0], this.nodes[1]);
}
;
_.gateCurrent = 0;
var Lcom_lushprojects_circuitjs1_client_JfetElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'JfetElm', 175);
function $calcResistance(this$static, lux){
  var r;
  r = (this$static.maxLux - lux + 1) * 10;
  r = toDouble_0(fromDouble_0($wnd.Math.round(r)));
  return r;
}

function $setPoints_11(this$static){
  $setPoints(this$static);
  $calcLeads(this$static, 32);
  this$static.lux = this$static.maxLux * this$static.position + this$static.minLux;
  this$static.resistance = $calcResistance(this$static, this$static.lux);
  new Point;
  new Point;
}

function LDRElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.minLux = 0.1;
  this.maxLux = $intern_47;
  this.position = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.lux = this.maxLux * this.position + this.minLux;
  this.resistance = $calcResistance(this, this.lux);
  this.sliderText = unescape_0($nextToken(st));
}

defineClass(89, 4, {4:1, 7:1, 89:1}, LDRElm);
_.calculateCurrent = function calculateCurrent_20(){
  this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance;
}
;
_.dumpXml = function dumpXml_41(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ps', this.position);
  dumpAttr_1(elem, 'st', this.sliderText);
}
;
_.execute = function execute_9(){
  $setPoints_11(this);
}
;
_.getDumpType = function getDumpType_54(){
  return 374;
}
;
_.getPostCount = function getPostCount_42(){
  return 2;
}
;
_.setPoints = function setPoints_38(){
  $setPoints_11(this);
}
;
_.stamp = function stamp_41(){
  this.lux = this.maxLux * this.position + this.minLux;
  this.resistance = $calcResistance(this, this.lux);
  $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.lux = 0;
_.maxLux = 0;
_.minLux = 0;
_.position = 0;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_LDRElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LDRElm', 89);
function $setupPins_8(this$static){
  var i;
  if (this$static.sizeX == 0 || this$static.sizeY == 0) {
    this$static.sizeX = this$static.sizeY = 8;
    $allocNodes(this$static);
  }
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.sizeX + this$static.sizeY, 0, 1);
  for (i = 0; i != this$static.sizeX; i++)
    this$static.pins[i] = new ChipElm$Pin(this$static, i, 1, '');
  for (i = 0; i != this$static.sizeY; i++)
    this$static.pins[i + this$static.sizeX] = new ChipElm$Pin(this$static, i, 2, '');
}

function LEDArrayElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  try {
    this.sizeX = __parseAndValidateInt($nextToken(st), 10);
    this.sizeY = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $allocNodes(this);
  $setupPins_8(this);
  $setPoints_0(this);
}

defineClass(92, 10, {10:1, 4:1, 7:1, 92:1}, LEDArrayElm);
_.calculateCurrent = function calculateCurrent_21(){
  var cur, i, ix, iy;
  i = 0;
  for (ix = 0; ix != this.sizeX; ix++)
    this.pins[ix].current_0 = 0;
  if (this.diodes == null)
    return;
  for (iy = 0; iy != this.sizeY; iy++) {
    cur = 0;
    for (ix = 0; ix != this.sizeX; ++ix , i++) {
      this.currents_0[i] = $calculateCurrent_0(this.diodes[i], this.volts[this.sizeX + iy] - this.volts[ix]);
      cur += this.currents_0[i];
      this.pins[ix].current_0 += this.currents_0[i];
    }
    this.pins[iy + this.sizeX].current_0 = -cur;
  }
}
;
_.doStep = function doStep_32(){
  var i, ix, iy;
  $doStep(this);
  i = 0;
  for (iy = 0; iy != this.sizeY; iy++)
    for (ix = 0; ix != this.sizeX; ++ix , i++)
      $doStep_0(this.diodes[i], this.volts[this.sizeX + iy] - this.volts[ix]);
}
;
_.dumpXml = function dumpXml_42(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'sx', this.sizeX);
  dumpAttr_0(elem, 'sy', this.sizeY);
}
;
_.getDumpType = function getDumpType_55(){
  return 405;
}
;
_.getMatrixConnection = function getMatrixConnection_8(n1, n2){
  return true;
}
;
_.getPostCount = function getPostCount_43(){
  return this.sizeX + this.sizeY;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_34(){
  return 0;
}
;
_.nonLinear_0 = function nonLinear_14(){
  return true;
}
;
_.reset_0 = function reset_28(){
}
;
_.setupPins = function setupPins_19(){
  $setupPins_8(this);
}
;
_.stamp = function stamp_42(){
  var i, model;
  $stamp(this);
  this.diodes = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Diode_2_classLit, $intern_10, 32, this.sizeX * this.sizeY, 0, 1);
  model = getModelWithName_1('default-led');
  for (i = 0; i != this.diodes.length; i++) {
    this.diodes[i] = new Diode(sim);
    $setup(this.diodes[i], model);
    $stamp_0(this.diodes[i], this.nodes[this.sizeX + (i / this.sizeX | 0)], this.nodes[i % this.sizeX]);
  }
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, this.diodes.length, 15, 1);
}
;
_.stepFinished = function stepFinished_13(){
  var i;
  for (i = 0; i != this.currents_0.length; i++)
    $wnd.Math.abs(this.currents_0[i]) > $intern_41 && $stop(sim, 'max current exceeded');
}
;
var Lcom_lushprojects_circuitjs1_client_LEDArrayElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LEDArrayElm', 92);
function LEDElm(xa, ya, xb, yb, f, st){
  DiodeElm_0.call(this, xa, ya, xb, yb, f, st);
  if ((f & 3) == 0) {
    this.model = getModelWithParameters(2.1024259, 0);
    this.modelName = this.model.name_0;
    console_0('model name wparams = ' + this.modelName);
    $setup_0(this);
  }
  this.colorR = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.colorG = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.colorB = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.maxBrightnessCurrent = $intern_32;
  try {
    this.maxBrightnessCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(108, 35, {4:1, 35:1, 7:1, 108:1}, LEDElm);
_.dumpXml = function dumpXml_43(doc, elem){
  $dumpXml_5(this, doc, elem);
  dumpAttr(elem, 'cr', this.colorR);
  dumpAttr(elem, 'cg', this.colorG);
  dumpAttr(elem, 'cb', this.colorB);
  dumpAttr(elem, 'mbc', this.maxBrightnessCurrent);
}
;
_.getDumpType = function getDumpType_56(){
  return 162;
}
;
_.setPoints = function setPoints_39(){
  $setPoints_8(this);
  $interpPoint(this.point1, this.point2, 0.5 - 12 / this.dn);
  $interpPoint(this.point1, this.point2, 0.5 + 12 / this.dn);
  $interpPoint(this.point1, this.point2, 0.5);
}
;
_.colorB = 0;
_.colorG = 0;
_.colorR = 0;
_.maxBrightnessCurrent = 0;
var Lcom_lushprojects_circuitjs1_client_LEDElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LEDElm', 108);
function $getConnectedPost(this$static, n){
  var key, le, myPost;
  key = this$static.busWidth > 1?this$static.text_0 + ':' + n:this$static.text_0;
  myPost = $getPost_1(this$static, n);
  le = castTo($getStringValue(labelList, key), 150);
  if (le)
    return le.point;
  le = new LabeledNodeElm$LabelEntry;
  le.point = myPost;
  $putStringValue(labelList, key, le);
  return null;
}

function $getPost_1(this$static, n){
  if (this$static.busWidth == 1)
    return this$static.point1;
  return new Point_1(this$static.point1.x_0, this$static.point1.y_0, n);
}

function LabeledNodeElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 4);
  this.busWidth = 1;
  this.text_0 = $nextToken(st);
  if ((this.flags & 4) == 0) {
    while ($hasMoreTokens(st))
      this.text_0 += ' ' + $nextToken(st);
  }
   else {
    this.text_0 = unescape_0(this.text_0);
  }
}

defineClass(79, 4, {4:1, 7:1, 79:1}, LabeledNodeElm);
_.dumpXml = function dumpXml_44(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_1(elem, 'te', this.text_0);
}
;
_.getBusWidth = function getBusWidth_1(){
  return this.busWidth;
}
;
_.getConnectedPost = function getConnectedPost_3(){
  return $getConnectedPost(this, 0);
}
;
_.getConnectedPost_0 = function getConnectedPost_4(n){
  return $getConnectedPost(this, n);
}
;
_.getConnection = function getConnection_26(n1, n2){
  return n1 == n2;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_21(n){
  if (this.currents_0 != null)
    return -this.currents_0[n];
  return -this.current_1;
}
;
_.getDumpType = function getDumpType_57(){
  return 207;
}
;
_.getPost = function getPost_16(n){
  return $getPost_1(this, n);
}
;
_.getPostCount = function getPostCount_44(){
  return this.busWidth;
}
;
_.getPostWidth = function getPostWidth_5(n){
  return this.busWidth;
}
;
_.getVoltageDiff = function getVoltageDiff_14(){
  return this.volts[0];
}
;
_.getWireSegments = function getWireSegments_0(list){
  var b, ep0, ep1;
  for (b = 0; b < this.busWidth; b++) {
    ep0 = pointKey($getPost_1(this, b));
    ep1 = this.busWidth > 1?'label:' + this.text_0 + ':' + b:'label:' + this.text_0;
    $add_2(list, new SimulationManager$WireSegment(this, b, ep0, ep1));
  }
}
;
_.getXmlDumpType = function getXmlDumpType_15(){
  return 'ln';
}
;
_.isRemovableWire = function isRemovableWire_6(){
  return true;
}
;
_.isWireEquivalent = function isWireEquivalent_7(){
  return true;
}
;
_.setCurrent = function setCurrent_8(vs, c){
  this.current_1 = c;
}
;
_.setNode = function setNode_1(p, n){
  var key;
  this.nodes[p] = n;
  key = this.busWidth > 1?this.text_0 + ':' + p:this.text_0;
  castTo($getStringValue(labelList, key), 150);
}
;
_.setPoints = function setPoints_40(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 17 / this.dn);
}
;
_.setWireCurrent = function setWireCurrent_1(bit, c){
  this.currents_0 != null?(this.currents_0[bit] = c):(this.current_1 = c);
}
;
_.busWidth = 0;
var labelList;
var Lcom_lushprojects_circuitjs1_client_LabeledNodeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LabeledNodeElm', 79);
function LabeledNodeElm$LabelEntry(){
}

defineClass(150, 1, {150:1}, LabeledNodeElm$LabelEntry);
var Lcom_lushprojects_circuitjs1_client_LabeledNodeElm$LabelEntry_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LabeledNodeElm/LabelEntry', 150);
function $startIteration_1(this$static){
  var cap, capc, capw, cr, nom_r, tp;
  nom_r = this$static.nom_v * this$static.nom_v / this$static.nom_pow;
  tp = this$static.temp > 5390?5390:this$static.temp;
  this$static.resistance = nom_r * (1.26104 - 4.90662 * $wnd.Math.sqrt(17.1839 / tp - 0.00318794) - 7.8569 / (tp - 187.56));
  cap = 1.57E-4 * this$static.nom_pow;
  capw = cap * this$static.warmTime / 0.4;
  capc = cap * this$static.coolTime / 0.4;
  this$static.temp += (this$static.volts[0] - this$static.volts[1]) * this$static.current_1 * sim.timeStep_0 / capw;
  cr = 2600 / this$static.nom_pow;
  this$static.temp -= sim.timeStep_0 * (this$static.temp - 300) / (capc * cr);
}

function LampElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.temp = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  isNaN(this.temp) && (this.temp = 300);
  this.nom_pow = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.nom_v = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.warmTime = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.coolTime = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  $startIteration_1(this);
}

defineClass(82, 4, {4:1, 7:1, 82:1}, LampElm);
_.calculateCurrent = function calculateCurrent_22(){
  this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance;
  this.resistance == 0 && (this.current_1 = 0);
}
;
_.doStep = function doStep_33(){
  $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.dumpXml = function dumpXml_45(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'te', this.temp);
  dumpAttr(elem, 'np', this.nom_pow);
  dumpAttr(elem, 'nv', this.nom_v);
  dumpAttr(elem, 'wa', this.warmTime);
  dumpAttr(elem, 'co', this.coolTime);
}
;
_.getDumpType = function getDumpType_58(){
  return 181;
}
;
_.getScopeValue = function getScopeValue_1(x_0){
  return x_0 == 2?this.resistance:x_0 == 3?this.current_1:x_0 == 7?(this.volts[0] - this.volts[1]) * this.current_1:this.volts[0] - this.volts[1];
}
;
_.nonLinear_0 = function nonLinear_15(){
  return true;
}
;
_.reset_0 = function reset_29(){
  $reset(this);
  this.temp = 300;
  $startIteration_1(this);
}
;
_.setPoints = function setPoints_41(){
  var br;
  $setPoints(this);
  $calcLeads(this, 16);
  this.bulbLead = $newPointArray(2);
  this.filament = $newPointArray(2);
  this.bulbR = 20;
  this.filament[0] = $interpPoint_0(this.lead1, this.lead2, 0, 24);
  this.filament[1] = $interpPoint_0(this.lead1, this.lead2, 1, 24);
  br = 24 - $wnd.Math.sqrt(this.bulbR * this.bulbR - 256);
  this.bulbLead[0] = $interpPoint_0(this.lead1, this.lead2, 0, br);
  this.bulbLead[1] = $interpPoint_0(this.lead1, this.lead2, 1, br);
  $interpPoint(this.filament[0], this.filament[1], 0.5);
}
;
_.stamp = function stamp_43(){
}
;
_.startIteration = function startIteration_10(){
  $startIteration_1(this);
}
;
_.bulbR = 0;
_.coolTime = 0;
_.nom_pow = 0;
_.nom_v = 0;
_.resistance = 0;
_.temp = 0;
_.warmTime = 0;
var Lcom_lushprojects_circuitjs1_client_LampElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LampElm', 82);
function $doLoad(this$static){
  var i, i0, inputEnabled;
  if ((this$static.flags & 16) != 0 && this$static.pins[this$static.setPin].value_0) {
    for (i0 = 0; i0 != this$static.bits; i0++)
      this$static.outputValues[i0] = true;
    this$static.lastLoad = this$static.pins[this$static.loadPin].value_0;
    return;
  }
  if ((this$static.flags & 8) != 0 && this$static.pins[this$static.resetPin].value_0) {
    for (i0 = 0; i0 != this$static.bits; i0++)
      this$static.outputValues[i0] = false;
    this$static.lastLoad = this$static.pins[this$static.loadPin].value_0;
    return;
  }
  inputEnabled = true;
  (this$static.flags & 96) >> 5 >= 1 && this$static.pins[this$static.ie1Pin].value_0 && (inputEnabled = false);
  (this$static.flags & 96) >> 5 >= 2 && this$static.pins[this$static.ie2Pin].value_0 && (inputEnabled = false);
  if (inputEnabled && this$static.pins[this$static.loadPin].value_0 && ((this$static.flags & 4) != 0 || !this$static.lastLoad))
    for (i = 0; i != this$static.bits; i++)
      this$static.outputValues[i] = this$static.pins[i].value_0;
  this$static.lastLoad = this$static.pins[this$static.loadPin].value_0;
}

function $restoreOutputValues(this$static){
  var i, ov;
  ov = (this$static.outputValues == null && (this$static.outputValues = initUnidimensionalArray(Z_classLit, $intern_22, 5, this$static.bits, 16, 1)) , this$static.outputValues);
  for (i = 0; i != this$static.bits; i++)
    ov[i] = this$static.pins[i + this$static.bits].value_0;
}

function $setupPins_9(this$static){
  var bitsY, extraLeftPins, ieCount, leftPos, oeCount, pinIndex, rightPos;
  this$static.sizeX = 2;
  ieCount = (this$static.flags & 96) >> 5;
  oeCount = (this$static.flags & 96) >> 5;
  extraLeftPins = ((this$static.flags & 8) != 0?1:0) + ((this$static.flags & 16) != 0?1:0) + ieCount;
  bitsY = this$static.bitOrder == 2?1:this$static.bits;
  this$static.sizeY = bitsY + 1 + extraLeftPins > bitsY + oeCount?bitsY + 1 + extraLeftPins:bitsY + oeCount;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.bits * 2 + 1 + ((this$static.flags & 8) != 0?1:0) + ((this$static.flags & 16) != 0?1:0) + ((this$static.flags & 96) >> 5) + ((this$static.flags & 96) >> 5), 0, 1);
  $makeBitPins(this$static, this$static.bits, 0, 2, 0, 'I', false, false, false);
  $makeBitPins(this$static, this$static.bits, 0, 3, this$static.bits, 'O', (this$static.flags & 96) >> 5 <= 0, (this$static.flags & 2) != 0, false);
  pinIndex = this$static.bits * 2;
  leftPos = bitsY;
  this$static.pins[this$static.loadPin = pinIndex++] = new ChipElm$Pin(this$static, leftPos++, 2, (this$static.flags & 4) == 0?'':'Ld');
  this$static.pins[this$static.loadPin].clock = (this$static.flags & 4) == 0;
  (this$static.flags & 8) != 0 && (this$static.pins[this$static.resetPin = pinIndex++] = new ChipElm$Pin(this$static, leftPos++, 2, 'R'));
  (this$static.flags & 16) != 0 && (this$static.pins[this$static.setPin = pinIndex++] = new ChipElm$Pin(this$static, leftPos++, 2, 'S'));
  rightPos = leftPos;
  ieCount >= 1 && (this$static.pins[this$static.ie1Pin = pinIndex++] = new ChipElm$Pin(this$static, leftPos++, 2, 'IE'));
  ieCount >= 2 && (this$static.pins[this$static.ie2Pin = pinIndex++] = new ChipElm$Pin(this$static, leftPos++, 2, 'IE'));
  oeCount >= 1 && (this$static.pins[this$static.oe1Pin = pinIndex++] = new ChipElm$Pin(this$static, rightPos++, 3, 'OE'));
  oeCount >= 2 && (this$static.pins[this$static.oe2Pin = pinIndex++] = new ChipElm$Pin(this$static, rightPos++, 3, 'OE'));
  this$static.intNodes = pinIndex;
  $allocNodes(this$static);
}

function LatchElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.lastLoad = false;
  if ((this.flags & 2) == 0) {
    this.flags |= 2;
    $setupPins_9(this);
  }
  $restoreOutputValues(this);
}

defineClass(204, 10, $intern_18, LatchElm);
_.doStep = function doStep_34(){
  var i, outputEnabled, v;
  if ((this.flags & 96) >> 5 <= 0) {
    $doStep(this);
    return;
  }
  outputEnabled = true;
  (this.flags & 96) >> 5 >= 1 && this.pins[this.oe1Pin].value_0 && (outputEnabled = false);
  (this.flags & 96) >> 5 >= 2 && this.pins[this.oe2Pin].value_0 && (outputEnabled = false);
  for (i = 0; i < this.bits; i++) {
    v = (this.outputValues == null && (this.outputValues = initUnidimensionalArray(Z_classLit, $intern_22, 5, this.bits, 16, 1)) , this.outputValues)[i]?this.highVoltage:0;
    $updateVoltageSource(this.vSources[i], v);
    outputEnabled?$stampResistor(this.nodes[this.intNodes + i], this.nodes[this.bits + i], 1):$stampResistor(this.nodes[this.bits + i], ground, $intern_31);
  }
}
;
_.execute_0 = function execute_10(){
  var i;
  $doLoad(this);
  for (i = 0; i != this.bits; i++)
    this.pins[i + this.bits].value_0 = (this.outputValues == null && (this.outputValues = initUnidimensionalArray(Z_classLit, $intern_22, 5, this.bits, 16, 1)) , this.outputValues)[i];
}
;
_.getConnection = function getConnection_27(n1, n2){
  return false;
}
;
_.getDumpType = function getDumpType_59(){
  return 168;
}
;
_.getInternalNodeCount = function getInternalNodeCount_9(){
  return (this.flags & 96) >> 5 > 0?this.bits:0;
}
;
_.getMatrixConnection = function getMatrixConnection_9(n1, n2){
  var i;
  if ((this.flags & 96) >> 5 > 0) {
    for (i = 0; i < this.bits; i++)
      if ($comparePair(n1, n2, this.intNodes + i, this.bits + i))
        return true;
  }
  return false;
}
;
_.getPostCount = function getPostCount_45(){
  return this.bits * 2 + 1 + ((this.flags & 8) != 0?1:0) + ((this.flags & 16) != 0?1:0) + ((this.flags & 96) >> 5) + ((this.flags & 96) >> 5);
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_35(){
  return this.bits;
}
;
_.hasGroundConnection = function hasGroundConnection_14(n1){
  if ((this.flags & 96) >> 5 > 0)
    return n1 >= this.bits && n1 < this.bits * 2;
  return this.pins[n1].output;
}
;
_.needsBits = function needsBits_7(){
  return true;
}
;
_.nonLinear_0 = function nonLinear_16(){
  return (this.flags & 96) >> 5 > 0;
}
;
_.reset_0 = function reset_30(){
  $reset_0(this);
  this.outputValues = null;
}
;
_.setVoltageSource = function setVoltageSource_12(j, vs){
  if ((this.flags & 96) >> 5 > 0) {
    (this.vSources == null || this.vSources.length != this.bits) && (this.vSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, this.bits, 0, 1));
    this.vSources[j] = vs;
    $setNodes(vs, ground, this.nodes[this.intNodes + j]);
  }
   else {
    $setVoltageSource(this, j, vs);
  }
}
;
_.setupPins = function setupPins_20(){
  $setupPins_9(this);
}
;
_.stamp = function stamp_44(){
  var i;
  if ((this.flags & 96) >> 5 <= 0) {
    $stamp(this);
    return;
  }
  for (i = 0; i < this.bits; i++) {
    $stampVoltageSource(ground, this.nodes[this.intNodes + i], this.vSources[i]);
  }
}
;
_.startIteration = function startIteration_11(){
  var i, p;
  if ((this.flags & 96) >> 5 <= 0) {
    $startIteration(this);
    return;
  }
  for (i = 0; i < this.bits * 2 + 1 + ((this.flags & 8) != 0?1:0) + ((this.flags & 16) != 0?1:0) + ((this.flags & 96) >> 5) + ((this.flags & 96) >> 5); i++) {
    p = this.pins[i];
    p.output || (p.value_0 = this.volts[i] > this.highVoltage / 2);
  }
  $doLoad(this);
}
;
_.ie1Pin = 0;
_.ie2Pin = 0;
_.intNodes = 0;
_.lastLoad = false;
_.loadPin = 0;
_.oe1Pin = 0;
_.oe2Pin = 0;
_.resetPin = 0;
_.setPin = 0;
var Lcom_lushprojects_circuitjs1_client_LatchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LatchElm', 204);
function LogicInputElm(xa, ya, xb, yb, f, st){
  SwitchElm.call(this, xa, ya, xb, yb, f, st);
  try {
    this.hiV = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.loV = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 13)) {
      this.hiV = 5;
      this.loV = 0;
    }
     else 
      throw toJs($e0);
  }
}

defineClass(59, 23, {4:1, 7:1, 59:1, 23:1}, LogicInputElm);
_.calculateCurrent = function calculateCurrent_23(){
}
;
_.doStep = function doStep_35(){
  var v;
  v = this.position == 0?this.loV:this.hiV;
  (this.flags & 1) != 0 && (v = this.loV + this.position * (this.hiV - this.loV) * 0.5);
  $updateVoltageSource(this.voltSource_0, v);
}
;
_.dumpXml = function dumpXml_46(doc, elem){
  $dumpXml_1(this, elem);
  this.hiV != 5 && dumpAttr(elem, 'hi', this.hiV);
  this.loV != 0 && dumpAttr(elem, 'lo', this.loV);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_22(n){
  return this.current_1;
}
;
_.getDumpType = function getDumpType_60(){
  return 76;
}
;
_.getPostCount = function getPostCount_46(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_15(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_36(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_15(n1){
  return true;
}
;
_.isRemovableWire = function isRemovableWire_7(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent_8(){
  return false;
}
;
_.setCurrent = function setCurrent_9(vs, c){
  this.current_1 = c;
}
;
_.setPoints = function setPoints_42(){
  $setPoints_3(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 12 / this.dn);
}
;
_.stamp = function stamp_45(){
  $stampVoltageSource(ground, this.nodes[0], this.voltSource_0);
}
;
_.validate = function validate_13(){
  return $validateRailNode(this, 0);
}
;
_.hiV = 0;
_.loV = 0;
var Lcom_lushprojects_circuitjs1_client_LogicInputElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LogicInputElm', 59);
function LogicOutputElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  try {
    this.threshold = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 13)) {
      this.threshold = 2.5;
    }
     else 
      throw toJs($e0);
  }
}

defineClass(120, 4, {4:1, 7:1, 120:1}, LogicOutputElm);
_.dumpXml = function dumpXml_47(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  this.threshold != 2.5 && dumpAttr(elem, 'th', this.threshold);
}
;
_.getDumpType = function getDumpType_61(){
  return 77;
}
;
_.getPostCount = function getPostCount_47(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_16(){
  return this.volts[0];
}
;
_.hasGroundConnection = function hasGroundConnection_16(n1){
  return (this.flags & 4) != 0;
}
;
_.setPoints = function setPoints_43(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 12 / this.dn);
}
;
_.stamp = function stamp_46(){
  (this.flags & 4) != 0 && $stampResistor(this.nodes[0], ground, $intern_50);
}
;
_.threshold = 0;
var Lcom_lushprojects_circuitjs1_client_LogicOutputElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'LogicOutputElm', 120);
function MBBSwitchElm(xa, ya, xb, yb, f, st){
  SwitchElm.call(this, xa, ya, xb, yb, f, st);
  this.link_0 = (new Integer_0($nextToken(st))).value_0;
  this.voltSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, 2, 0, 1);
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
}

defineClass(77, 23, {4:1, 7:1, 77:1, 23:1}, MBBSwitchElm);
_.calculateCurrent = function calculateCurrent_24(){
  if (this.resistance > 0) {
    this.currents_0[0] = this.both || this.position == 0?(this.volts[0] - this.volts[1]) / this.resistance:0;
    this.currents_0[1] = this.both || this.position == 2?(this.volts[0] - this.volts[2]) / this.resistance:0;
    return;
  }
  this.both || (this.currents_0[1 - (this.position / 2 | 0)] = 0);
}
;
_.dumpXml = function dumpXml_48(doc, elem){
  $dumpXml_1(this, elem);
  dumpAttr_0(elem, 'li', this.link_0);
}
;
_.getConnection = function getConnection_28(n1, n2){
  if (this.both)
    return true;
  return $comparePair(n1, n2, 0, 1 + (this.position / 2 | 0));
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_23(n){
  if (n == 0)
    return -this.currents_0[0] - this.currents_0[1];
  return this.currents_0[n - 1];
}
;
_.getDumpType = function getDumpType_62(){
  return 416;
}
;
_.getPost = function getPost_17(n){
  return n == 0?this.point1:this.swposts[n - 1];
}
;
_.getPostCount = function getPostCount_48(){
  return 3;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_37(){
  this.both = this.position == 1 || this.position == 3;
  if (this.resistance > 0)
    return 0;
  return this.both?2:1;
}
;
_.isRemovableWire = function isRemovableWire_8(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent_9(){
  return this.resistance == 0;
}
;
_.setCurrent = function setCurrent_10(vs, c){
  vs == this.voltSources[0]?(this.currents_0[this.both?0:this.position / 2 | 0] = c):vs == this.voltSources[1] && (this.currents_0[1] = c);
}
;
_.setPoints = function setPoints_44(){
  var hs, i;
  $setPoints_3(this);
  $calcLeads(this, 32);
  this.swposts = $newPointArray(2);
  this.swpoles = $newPointArray(4);
  for (i = 0; i != 2; i++) {
    hs = -16 * i;
    i == 0 && (hs = 16);
    $interpPoint_2(this.lead1, this.lead2, this.swpoles[i], 1, hs);
    $interpPoint_2(this.point1, this.point2, this.swposts[i], 1, hs);
  }
}
;
_.setVoltageSource = function setVoltageSource_13(n, v){
  this.voltSources[n] = v;
  this.both?$setNodes(v, this.nodes[0], this.nodes[n + 1]):this.position == 0?$setNodes(v, this.nodes[0], this.nodes[1]):$setNodes(v, this.nodes[0], this.nodes[2]);
}
;
_.stamp = function stamp_47(){
  var vs;
  if (this.resistance > 0) {
    (this.both || this.position == 0) && $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
    (this.both || this.position == 2) && $stampResistor(this.nodes[0], this.nodes[2], this.resistance);
    return;
  }
  vs = 0;
  (this.both || this.position == 0) && $stampVoltageSource_1(this.voltSources[vs++]);
  (this.both || this.position == 2) && $stampVoltageSource_1(this.voltSources[vs++]);
}
;
_.validate = function validate_14(){
  var b, fpi;
  if (this.resistance > 0)
    return true;
  b = this.position == 1 || this.position == 3;
  if (b || this.position == 0) {
    fpi = new FindPathInfo(2, this, this.nodes[0], sim);
    if ($findPath(fpi, this.nodes[1])) {
      this.resistance = $intern_28;
      return false;
    }
  }
  if (b || this.position == 2) {
    fpi = new FindPathInfo(2, this, this.nodes[0], sim);
    if ($findPath(fpi, this.nodes[2])) {
      this.resistance = $intern_28;
      return false;
    }
  }
  return true;
}
;
_.both = false;
_.link_0 = 0;
var Lcom_lushprojects_circuitjs1_client_MBBSwitchElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'MBBSwitchElm', 77);
function MemristorElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.r_on = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.r_off = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.dopeWidth = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.totalWidth = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.mobility = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  try {
    this.current_1 = __parseAndValidateDouble($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.resistance = 100;
}

defineClass(96, 4, {4:1, 7:1, 96:1}, MemristorElm);
_.calculateCurrent = function calculateCurrent_25(){
  this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance;
}
;
_.doStep = function doStep_36(){
  $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.dumpXml = function dumpXml_49(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ron', this.r_on);
  dumpAttr(elem, 'rof', this.r_off);
  dumpAttr(elem, 'do', this.dopeWidth);
  dumpAttr(elem, 'to', this.totalWidth);
  dumpAttr(elem, 'mo', this.mobility);
}
;
_.getDumpType = function getDumpType_63(){
  return 109;
}
;
_.getScopeValue = function getScopeValue_2(x_0){
  return x_0 == 2?this.resistance:x_0 == 3?this.current_1:x_0 == 7?(this.volts[0] - this.volts[1]) * this.current_1:this.volts[0] - this.volts[1];
}
;
_.nonLinear_0 = function nonLinear_17(){
  return true;
}
;
_.reset_0 = function reset_31(){
  this.dopeWidth = 0;
}
;
_.setPoints = function setPoints_45(){
  $setPoints(this);
  $calcLeads(this, 32);
  new Point;
  new Point;
}
;
_.stamp = function stamp_48(){
}
;
_.startIteration = function startIteration_12(){
  var wd;
  wd = this.dopeWidth / this.totalWidth;
  this.dopeWidth += sim.timeStep_0 * this.mobility * this.r_on * this.current_1 / this.totalWidth;
  this.dopeWidth < 0 && (this.dopeWidth = 0);
  this.dopeWidth > this.totalWidth && (this.dopeWidth = this.totalWidth);
  this.resistance = this.r_on * wd + this.r_off * (1 - wd);
}
;
_.dopeWidth = 0;
_.mobility = 0;
_.r_off = 0;
_.r_on = 0;
_.resistance = 0;
_.totalWidth = 0;
var Lcom_lushprojects_circuitjs1_client_MemristorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'MemristorElm', 96);
function $reset_9(this$static){
  $reset_0(this$static);
  this$static.pins[2].value_0 = true;
  this$static.triggered = this$static.prevInputValue = false;
}

function MonostableElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.prevInputValue = false;
  this.retriggerable = false;
  this.triggered = false;
  this.lastRisingEdge = 0;
  this.delay = $intern_32;
  this.retriggerable = $booleanValue(($clinit_Boolean() , $equalsIgnoreCase($nextToken(st))));
  this.delay = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  $reset_9(this);
}

defineClass(244, 10, $intern_18, MonostableElm);
_.dumpXml = function dumpXml_50(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_2(elem, 'rt', this.retriggerable);
  dumpAttr(elem, 'dl', this.delay);
}
;
_.execute_0 = function execute_11(){
  if (this.pins[0].value_0 && this.prevInputValue != this.pins[0].value_0 && (this.retriggerable || !this.triggered)) {
    this.lastRisingEdge = sim.t;
    this.pins[1].value_0 = true;
    this.pins[2].value_0 = false;
    this.triggered = true;
  }
  if (this.triggered && sim.t > this.lastRisingEdge + this.delay) {
    this.pins[1].value_0 = false;
    this.pins[2].value_0 = true;
    this.triggered = false;
  }
  this.prevInputValue = this.pins[0].value_0;
}
;
_.getDumpType = function getDumpType_64(){
  return 194;
}
;
_.getPostCount = function getPostCount_49(){
  return 3;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_38(){
  return 2;
}
;
_.reset_0 = function reset_32(){
  $reset_9(this);
}
;
_.setupPins = function setupPins_21(){
  this.sizeX = 2;
  this.sizeY = 2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 3, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, '');
  this.pins[0].clock = true;
  this.pins[1] = new ChipElm$Pin(this, 0, 3, 'Q');
  this.pins[1].output = true;
  this.pins[2] = new ChipElm$Pin(this, 1, 3, 'Q');
  this.pins[2].output = true;
}
;
_.delay = 0;
_.lastRisingEdge = 0;
_.prevInputValue = false;
_.retriggerable = false;
_.triggered = false;
var Lcom_lushprojects_circuitjs1_client_MonostableElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'MonostableElm', 244);
function $readSelectValue_0(this$static){
  var i, sel;
  sel = 0;
  for (i = 0; i < this$static.selectBitCount; i++)
    this$static.pins[this$static.selectPin + i].value_0 && (sel |= 1 << i);
  return sel;
}

function $setupPins_10(this$static){
  var g, i, inputPinCount, invertedCount, n, outputPinCount, strobeCount;
  this$static.outputCount = 1 << this$static.selectBitCount;
  if (this$static.inputMode == 2) {
    inputPinCount = this$static.outputCount * this$static.dataBusWidth;
    outputPinCount = this$static.dataBusWidth;
    invertedCount = (this$static.flags & 2) != 0?this$static.dataBusWidth:0;
    strobeCount = (this$static.flags & 4) != 0?1:0;
    this$static.sizeX = this$static.selectBitCount + 1;
    this$static.sizeY = this$static.outputCount + 1;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, inputPinCount + this$static.selectBitCount + outputPinCount + invertedCount + strobeCount, 0, 1);
    for (g = 0; g < this$static.outputCount; g++) {
      for (i = 0; i < this$static.dataBusWidth; i++) {
        n = g * this$static.dataBusWidth + i;
        this$static.pins[n] = new ChipElm$Pin(this$static, g, 2, 'I' + g);
        this$static.pins[n].busWidth = this$static.dataBusWidth;
        this$static.pins[n].busZ = i;
      }
    }
    this$static.selectPin = inputPinCount;
    for (i = 0; i < this$static.selectBitCount; i++) {
      n = this$static.selectPin + i;
      if ((this$static.flags & 8) != 0) {
        this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'S');
        this$static.pins[n].busWidth = this$static.selectBitCount;
        this$static.pins[n].busZ = i;
      }
       else {
        this$static.pins[n] = new ChipElm$Pin(this$static, i + 1, 1, 'S' + i);
      }
    }
    this$static.outputPin = this$static.selectPin + this$static.selectBitCount;
    for (i = 0; i < this$static.dataBusWidth; i++) {
      n = this$static.outputPin + i;
      this$static.pins[n] = new ChipElm$Pin(this$static, 0, 3, 'Q');
      this$static.pins[n].output = true;
      this$static.pins[n].busWidth = this$static.dataBusWidth;
      this$static.pins[n].busZ = i;
    }
    if ((this$static.flags & 2) != 0) {
      for (i = 0; i < this$static.dataBusWidth; i++) {
        n = this$static.outputPin + this$static.dataBusWidth + i;
        this$static.pins[n] = new ChipElm$Pin(this$static, 1, 3, 'Q');
        this$static.pins[n].output = true;
        this$static.pins[n].busWidth = this$static.dataBusWidth;
        this$static.pins[n].busZ = i;
      }
    }
    if ((this$static.flags & 4) != 0) {
      n = this$static.outputPin + this$static.dataBusWidth + invertedCount;
      this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'STR');
      this$static.strobe = n;
    }
     else 
      this$static.strobe = -1;
  }
   else if (this$static.inputMode == 1) {
    this$static.sizeX = this$static.selectBitCount + 1;
    this$static.sizeY = 3;
    strobeCount = (this$static.flags & 4) != 0?1:0;
    invertedCount = (this$static.flags & 2) != 0?1:0;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.outputCount + this$static.selectBitCount + 1 + invertedCount + strobeCount, 0, 1);
    for (i = 0; i < this$static.outputCount; i++) {
      this$static.pins[i] = new ChipElm$Pin(this$static, 0, 2, 'I');
      this$static.pins[i].busWidth = this$static.outputCount;
      this$static.pins[i].busZ = i;
    }
    this$static.selectPin = this$static.outputCount;
    for (i = 0; i < this$static.selectBitCount; i++) {
      n = this$static.selectPin + i;
      if ((this$static.flags & 8) != 0) {
        this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'S');
        this$static.pins[n].busWidth = this$static.selectBitCount;
        this$static.pins[n].busZ = i;
      }
       else {
        this$static.pins[n] = new ChipElm$Pin(this$static, i + 1, 1, 'S' + i);
      }
    }
    n = this$static.selectPin + this$static.selectBitCount;
    this$static.pins[n] = new ChipElm$Pin(this$static, 0, 3, 'Q');
    this$static.pins[n].output = true;
    this$static.outputPin = n;
    if ((this$static.flags & 2) != 0) {
      ++n;
      this$static.pins[n] = new ChipElm$Pin(this$static, 1, 3, 'Q');
      this$static.pins[n].output = true;
    }
    if ((this$static.flags & 4) != 0) {
      ++n;
      this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'STR');
      this$static.strobe = n;
    }
     else 
      this$static.strobe = -1;
  }
   else {
    this$static.sizeX = this$static.selectBitCount + 1;
    this$static.sizeY = this$static.outputCount + 1;
    strobeCount = (this$static.flags & 4) != 0?1:0;
    invertedCount = (this$static.flags & 2) != 0?1:0;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.outputCount + this$static.selectBitCount + 1 + invertedCount + strobeCount, 0, 1);
    for (i = 0; i < this$static.outputCount; i++)
      this$static.pins[i] = new ChipElm$Pin(this$static, i, 2, 'I' + i);
    this$static.selectPin = this$static.outputCount;
    for (i = 0; i < this$static.selectBitCount; i++) {
      n = this$static.selectPin + i;
      if ((this$static.flags & 8) != 0) {
        this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'S');
        this$static.pins[n].busWidth = this$static.selectBitCount;
        this$static.pins[n].busZ = i;
      }
       else {
        this$static.pins[n] = new ChipElm$Pin(this$static, i + 1, 1, 'S' + i);
      }
    }
    n = this$static.selectPin + this$static.selectBitCount;
    this$static.pins[n] = new ChipElm$Pin(this$static, 0, 3, 'Q');
    this$static.pins[n].output = true;
    this$static.outputPin = n;
    if ((this$static.flags & 2) != 0) {
      ++n;
      this$static.pins[n] = new ChipElm$Pin(this$static, 1, 3, 'Q');
      this$static.pins[n].output = true;
    }
    if ((this$static.flags & 4) != 0) {
      ++n;
      this$static.pins[n] = new ChipElm$Pin(this$static, 0, 1, 'STR');
      this$static.strobe = n;
    }
     else 
      this$static.strobe = -1;
  }
  $allocNodes(this$static);
}

function MultiplexerElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.dataBusWidth = 4;
  this.selectBitCount = 2;
  try {
    this.selectBitCount = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $setupPins_10(this);
}

defineClass(141, 10, {10:1, 4:1, 7:1, 141:1}, MultiplexerElm);
_.dumpXml = function dumpXml_51(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'se', this.selectBitCount);
  this.inputMode != 0 && dumpAttr_0(elem, 'im', this.inputMode);
  this.dataBusWidth != 4 && dumpAttr_0(elem, 'dw', this.dataBusWidth);
}
;
_.execute_0 = function execute_12(){
  var i, i0, selectedValue, strobed, val;
  selectedValue = $readSelectValue_0(this);
  if (this.inputMode == 2) {
    strobed = this.strobe != -1 && this.pins[this.strobe].value_0;
    for (i0 = 0; i0 < this.dataBusWidth; i0++) {
      val = !strobed && this.pins[selectedValue * this.dataBusWidth + i0].value_0;
      this.pins[this.outputPin + i0].value_0 = val;
    }
    if ((this.flags & 2) != 0) {
      for (i = 0; i < this.dataBusWidth; i++)
        this.pins[this.outputPin + this.dataBusWidth + i].value_0 = !this.pins[this.outputPin + i].value_0;
    }
  }
   else {
    val = this.pins[selectedValue].value_0;
    this.strobe != -1 && this.pins[this.strobe].value_0 && (val = false);
    this.pins[this.outputPin].value_0 = val;
    (this.flags & 2) != 0 && (this.pins[this.outputPin + 1].value_0 = !val);
  }
}
;
_.getDumpType = function getDumpType_65(){
  return 184;
}
;
_.getPostCount = function getPostCount_50(){
  var invertedCount, strobeCount;
  if (this.inputMode == 2) {
    invertedCount = (this.flags & 2) != 0?this.dataBusWidth:0;
    strobeCount = (this.flags & 4) != 0?1:0;
    return this.outputCount * this.dataBusWidth + this.selectBitCount + this.dataBusWidth + invertedCount + strobeCount;
  }
  invertedCount = (this.flags & 2) != 0?1:0;
  strobeCount = (this.flags & 4) != 0?1:0;
  return this.outputCount + this.selectBitCount + 1 + invertedCount + strobeCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_39(){
  var count;
  if (this.inputMode == 2) {
    count = this.dataBusWidth;
    (this.flags & 2) != 0 && (count += this.dataBusWidth);
    return count;
  }
  return (this.flags & 2) != 0?2:1;
}
;
_.getXmlDumpType = function getXmlDumpType_16(){
  return 'mux';
}
;
_.setupPins = function setupPins_22(){
  $setupPins_10(this);
}
;
_.dataBusWidth = 0;
_.inputMode = 0;
_.outputCount = 0;
_.outputPin = 0;
_.selectBitCount = 0;
_.selectPin = 0;
_.strobe = 0;
var Lcom_lushprojects_circuitjs1_client_MultiplexerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'MultiplexerElm', 141);
function NDarlingtonElm(xx, yy){
  $clinit_DarlingtonElm();
  DarlingtonElm.call(this, xx, yy, false);
}

defineClass(187, 72, $intern_37, NDarlingtonElm);
var Lcom_lushprojects_circuitjs1_client_NDarlingtonElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NDarlingtonElm', 187);
function NJfetElm(){
  MosfetElm_0.call(this);
  this.diode = new Diode(sim);
  $setup(this.diode, getModelWithName_1('default'));
}

defineClass(249, 175, $intern_54, NJfetElm);
var Lcom_lushprojects_circuitjs1_client_NJfetElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NJfetElm', 249);
function NMosfetElm(){
  MosfetElm_0.call(this);
}

defineClass(248, 46, $intern_54, NMosfetElm);
var Lcom_lushprojects_circuitjs1_client_NMosfetElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NMosfetElm', 248);
function $getPost_2(this$static, n){
  return n == 0?this$static.point1:n == 1?this$static.coll[0]:this$static.emit[0];
}

function $limitStep_0(this$static, vnew, vold){
  var arg;
  if (vnew > this$static.vcrit && $wnd.Math.abs(vnew - vold) > 0.05173) {
    if (vold > 0) {
      arg = 1 + (vnew - vold) / $intern_39;
      arg > 0?(vnew = vold + $intern_39 * $wnd.Math.log(arg)):(vnew = this$static.vcrit);
    }
     else {
      vnew = $intern_39 * $wnd.Math.log(vnew / $intern_39);
    }
    sim.converged = false;
  }
  return vnew;
}

function $setBeta(this$static, b){
  this$static.beta_0 = b;
  $setup_3(this$static);
}

function $setFlipped(this$static, flip){
  (this$static.flags & 1) != 0 != flip && (this$static.flags ^= 1);
}

function $setPoints_12(this$static){
  var hs2, pt;
  this$static.flags &= -3;
  this$static.flags |= globalFlags_0;
  $setPoints(this$static);
  (this$static.flags & 1) != 0 && (this$static.dsign = -this$static.dsign);
  hs2 = 16 * this$static.dsign * this$static.pnp;
  this$static.coll = $newPointArray(2);
  this$static.emit = $newPointArray(2);
  $interpPoint2(this$static.point1, this$static.point2, this$static.coll[0], this$static.emit[0], 1, hs2);
  this$static.rect = $newPointArray(4);
  $interpPoint2(this$static.point1, this$static.point2, this$static.rect[0], this$static.rect[1], 1 - 16 / this$static.dn, 16);
  $interpPoint2(this$static.point1, this$static.point2, this$static.rect[2], this$static.rect[3], 1 - 13 / this$static.dn, 16);
  $interpPoint2(this$static.point1, this$static.point2, this$static.coll[1], this$static.emit[1], 1 - 13 / this$static.dn, 6 * this$static.dsign * this$static.pnp);
  this$static.base = new Point;
  $interpPoint_1(this$static.point1, this$static.point2, this$static.base, 1 - 16 / this$static.dn);
  $createPolygon_0(this$static.rect[0], this$static.rect[2], this$static.rect[3], this$static.rect[1]);
  if (this$static.pnp == 1)
    $calcArrow(this$static.emit[1], this$static.emit[0], 8, 4);
  else {
    pt = $interpPoint_0(this$static.point1, this$static.point2, 1 - 11 / this$static.dn, -5 * this$static.dsign * this$static.pnp);
    $calcArrow(this$static.emit[0], pt, 8, 4);
  }
  $interpPoint(this$static.base, this$static.point2, 0.5);
}

function $setup_3(this$static){
  this$static.model = getModelWithNameOrCopy_1(this$static.modelName, this$static.model);
  this$static.modelName = this$static.model.name_0;
  this$static.vcrit = $intern_39 * $wnd.Math.log($intern_39 / ($wnd.Math.sqrt(2) * this$static.model.satCur));
}

function TransistorElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.pnp = (new Integer_0($nextToken(st))).value_0;
  this.beta_0 = 100;
  try {
    this.lastvbe = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.lastvbc = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.volts[0] = 0;
    this.volts[1] = -this.lastvbe;
    this.volts[2] = -this.lastvbc;
    this.beta_0 = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.modelName = unescape_0($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 13)) {
      this.modelName = 'default';
    }
     else 
      throw toJs($e0);
  }
  globalFlags_0 = this.flags & 2;
  $setup_3(this);
}

function TransistorElm_0(pnpflag){
  CircuitElm.call(this, 0, 0);
  this.pnp = pnpflag?-1:1;
  this.beta_0 = 100;
  this.modelName = lastModelName_1;
  $setup_3(this);
}

function calcJunctionCap(vj, cj0, vj0, mj){
  if (cj0 <= 0)
    return 0;
  return vj < 0.5 * vj0?cj0 / $wnd.Math.pow(1 - vj / vj0, mj):cj0 / $wnd.Math.pow(0.5, 1 + mj) * (1 - 0.5 * (1 + mj) + mj * vj / vj0);
}

defineClass(21, 4, $intern_55, TransistorElm);
_.doStep = function doStep_37(){
  var arg, c2, c4, cb, cbc, cbcn, cbe, cben, cc, ceqbc, ceqbe, csat, dqbdvc, dqbdve, evbc, evbcn, evbe, evben, gbc, gbcn, gbe, gben, gm, gmu, go, gpi, notConverged, oik, oikr, q1, q2, qb, sqarg, vbc, vbe, vtc, vte, vtn;
  vbc = this.pnp * (this.volts[0] - this.volts[1]);
  vbe = this.pnp * (this.volts[0] - this.volts[2]);
  notConverged = $wnd.Math.abs(vbc - this.lastvbc) > $intern_32 || $wnd.Math.abs(vbe - this.lastvbe) > $intern_32;
  notConverged && (sim.converged = false);
  notConverged?++this.localSubIters:(this.localSubIters = 0);
  this.gmin = 1.0E-12;
  if (this.localSubIters > 100 && this.badIters < 5) {
    this.gmin = $wnd.Math.exp(-9 * $wnd.Math.log(10) * (1 - this.localSubIters / 300));
    this.gmin > 0.1 && (this.gmin = 0.1);
  }
  vbc = $limitStep_0(this, vbc, this.lastvbc);
  vbe = $limitStep_0(this, vbe, this.lastvbe);
  this.lastvbc = vbc;
  this.lastvbe = vbe;
  csat = this.model.satCur;
  oik = this.model.invRollOffF;
  c2 = this.model.BEleakCur;
  vte = this.model.leakBEemissionCoeff * $intern_39;
  oikr = this.model.invRollOffR;
  c4 = this.model.BCleakCur;
  vtc = this.model.leakBCemissionCoeff * $intern_39;
  vtn = $intern_39 * this.model.emissionCoeffF;
  if (vbe > -5 * vtn) {
    evbe = $wnd.Math.exp(vbe / vtn);
    cbe = csat * (evbe - 1) + this.gmin * vbe;
    gbe = csat * evbe / vtn + this.gmin;
    if (c2 == 0) {
      cben = 0;
      gben = 0;
    }
     else {
      evben = $wnd.Math.exp(vbe / vte);
      cben = c2 * (evben - 1);
      gben = c2 * evben / vte;
    }
  }
   else {
    gbe = -csat / vbe + this.gmin;
    cbe = gbe * vbe;
    gben = -c2 / vbe;
    cben = gben * vbe;
  }
  vtn = $intern_39 * this.model.emissionCoeffR;
  if (vbc > -5 * vtn) {
    evbc = $wnd.Math.exp(vbc / vtn);
    cbc = csat * (evbc - 1) + this.gmin * vbc;
    gbc = csat * evbc / vtn + this.gmin;
    if (c4 == 0) {
      cbcn = 0;
      gbcn = 0;
    }
     else {
      evbcn = $wnd.Math.exp(vbc / vtc);
      cbcn = c4 * (evbcn - 1);
      gbcn = c4 * evbcn / vtc;
    }
  }
   else {
    gbc = -csat / vbc + this.gmin;
    cbc = gbc * vbc;
    gbcn = -c4 / vbc;
    cbcn = gbcn * vbc;
  }
  q1 = 1 / (1 - this.model.invEarlyVoltF * vbc - this.model.invEarlyVoltR * vbe);
  if (oik == 0 && oikr == 0) {
    qb = q1;
    dqbdve = q1 * q1 * this.model.invEarlyVoltR;
    dqbdvc = q1 * q1 * this.model.invEarlyVoltF;
  }
   else {
    q2 = oik * cbe + oikr * cbc;
    arg = $wnd.Math.max(0, 1 + 4 * q2);
    sqarg = 1;
    arg != 0 && (sqarg = $wnd.Math.sqrt(arg));
    qb = q1 * (1 + sqarg) / 2;
    dqbdve = q1 * (qb * this.model.invEarlyVoltR + oik * gbe / sqarg);
    dqbdvc = q1 * (qb * this.model.invEarlyVoltF + oikr * gbc / sqarg);
  }
  cc = 0;
  cc = cc + (cbe - cbc) / qb - cbc / this.model.betaR - cbcn;
  cb = cbe / this.beta_0 + cben + cbc / this.model.betaR + cbcn;
  this.ic = this.pnp * cc;
  this.ib = this.pnp * cb;
  this.ie = this.pnp * (-cc - cb);
  gpi = gbe / this.beta_0 + gben;
  gmu = gbc / this.model.betaR + gbcn;
  go = (gbc + (cbe - cbc) * dqbdvc / qb) / qb;
  gm = (gbe - (cbe - cbc) * dqbdve / qb) / qb - go;
  ceqbe = this.pnp * (cc + cb - vbe * (gm + go + gpi) + vbc * go);
  ceqbc = this.pnp * (-cc + vbe * (gm + go) - vbc * (gmu + go));
  (isInfinite(this.ib) || isNaN(this.ic)) && $stop(sim, 'infinite transistor current');
  $stampMatrix(this.nodes[1], this.nodes[1], gmu + go);
  $stampMatrix(this.nodes[1], this.nodes[0], -gmu + gm);
  $stampMatrix(this.nodes[1], this.nodes[2], -gm - go);
  $stampMatrix(this.nodes[0], this.nodes[0], gpi + gmu);
  $stampMatrix(this.nodes[0], this.nodes[2], -gpi);
  $stampMatrix(this.nodes[0], this.nodes[1], -gmu);
  $stampMatrix(this.nodes[2], this.nodes[0], -gpi - gm);
  $stampMatrix(this.nodes[2], this.nodes[1], -go);
  $stampMatrix(this.nodes[2], this.nodes[2], gpi + gm + go);
  $stampRightSide(this.nodes[0], -ceqbe - ceqbc);
  $stampRightSide(this.nodes[1], ceqbc);
  $stampRightSide(this.nodes[2], ceqbe);
  if (this.geqBE > 0) {
    $stampMatrix(this.nodes[0], this.nodes[0], this.geqBE);
    $stampMatrix(this.nodes[2], this.nodes[2], this.geqBE);
    $stampMatrix(this.nodes[0], this.nodes[2], -this.geqBE);
    $stampMatrix(this.nodes[2], this.nodes[0], -this.geqBE);
    $stampRightSide(this.nodes[0], -this.ceqBE);
    $stampRightSide(this.nodes[2], this.ceqBE);
  }
  if (this.geqBC > 0) {
    $stampMatrix(this.nodes[0], this.nodes[0], this.geqBC);
    $stampMatrix(this.nodes[1], this.nodes[1], this.geqBC);
    $stampMatrix(this.nodes[0], this.nodes[1], -this.geqBC);
    $stampMatrix(this.nodes[1], this.nodes[0], -this.geqBC);
    $stampRightSide(this.nodes[0], -this.ceqBC);
    $stampRightSide(this.nodes[1], this.ceqBC);
  }
}
;
_.dumpXml = function dumpXml_52(doc, elem){
  this.model.builtIn || this.model.dumped || $dumpXml_8(this.model, doc);
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'pn', this.pnp);
  dumpAttr(elem, 'be', this.beta_0);
  dumpAttr_1(elem, 'mo', this.modelName);
}
;
_.dumpXmlModel = function dumpXmlModel_2(doc){
  this.model.builtIn || this.model.dumped || $dumpXml_8(this.model, doc);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_24(n){
  if (n == 0)
    return -this.ib;
  if (n == 1)
    return -this.ic;
  return -this.ie;
}
;
_.getDumpType = function getDumpType_66(){
  return 116;
}
;
_.getPost = function getPost_18(n){
  return $getPost_2(this, n);
}
;
_.getPostCount = function getPostCount_51(){
  return 3;
}
;
_.getPower = function getPower_7(){
  return (this.volts[0] - this.volts[2]) * this.ib + (this.volts[1] - this.volts[2]) * this.ic;
}
;
_.getScopeValue = function getScopeValue_3(x_0){
  switch (x_0) {
    case 1:
      return this.ib;
    case 2:
      return this.ic;
    case 3:
      return this.ie;
    case 4:
      return this.volts[0] - this.volts[2];
    case 5:
      return this.volts[0] - this.volts[1];
    case 6:
      return this.volts[1] - this.volts[2];
    case 7:
      return (this.volts[0] - this.volts[2]) * this.ib + (this.volts[1] - this.volts[2]) * this.ic;
  }
  return 0;
}
;
_.nonLinear_0 = function nonLinear_18(){
  return true;
}
;
_.reset_0 = function reset_33(){
  this.volts[0] = this.volts[1] = this.volts[2] = 0;
  this.lastvbc = this.lastvbe = 0;
  this.capVoltBE = this.capVoltBC = this.capCurBE = this.capCurBC = 0;
  this.geqBE = this.geqBC = this.ceqBE = this.ceqBC = 0;
  this.badIters = 0;
  this.localSubIters = 0;
}
;
_.setPoints = function setPoints_46(){
  $setPoints_12(this);
}
;
_.stamp = function stamp_49(){
}
;
_.startIteration = function startIteration_13(){
  var cjc, cje, hasBCcap, hasBEcap, vjBC, vjBE, vtn;
  hasBEcap = this.model.junctionCapBE > 0 || this.model.transitTimeF > 0;
  hasBCcap = this.model.junctionCapBC > 0 || this.model.transitTimeR > 0;
  if (hasBEcap && sim.timeStep_0 > 0) {
    vjBE = this.pnp * this.capVoltBE;
    cje = calcJunctionCap(vjBE, this.model.junctionCapBE, this.model.junctionPotBE, this.model.junctionExpBE);
    if (this.model.transitTimeF > 0 && vjBE > 0) {
      vtn = $intern_39 * this.model.emissionCoeffF;
      cje += this.model.transitTimeF * this.model.satCur * $wnd.Math.exp(vjBE / vtn) / vtn;
    }
    this.geqBE = 2 * cje / sim.timeStep_0;
    this.geqBE < 1.0E-20?(this.geqBE = this.ceqBE = this.capCurBE = 0):(this.ceqBE = -this.geqBE * this.capVoltBE - this.capCurBE);
  }
  if (hasBCcap && sim.timeStep_0 > 0) {
    vjBC = this.pnp * this.capVoltBC;
    cjc = calcJunctionCap(vjBC, this.model.junctionCapBC, this.model.junctionPotBC, this.model.junctionExpBC);
    this.model.transitTimeR > 0 && vjBC > 0 && (cjc += this.model.transitTimeR * this.model.satCur * $wnd.Math.exp(vjBC / ($intern_39 * this.model.emissionCoeffR)) / ($intern_39 * this.model.emissionCoeffR));
    this.geqBC = 2 * cjc / sim.timeStep_0;
    this.geqBC < 1.0E-20?(this.geqBC = this.ceqBC = this.capCurBC = 0):(this.ceqBC = -this.geqBC * this.capVoltBC - this.capCurBC);
  }
}
;
_.stepFinished = function stepFinished_14(){
  var icapBC, icapBE;
  ($wnd.Math.abs(this.ic) > $intern_41 || $wnd.Math.abs(this.ib) > $intern_41) && $stop(sim, 'max current exceeded');
  this.localSubIters > 100?++this.badIters:(this.badIters = 0);
  if (this.geqBE > 0) {
    this.capVoltBE = this.volts[0] - this.volts[2];
    this.capCurBE = this.geqBE * this.capVoltBE + this.ceqBE;
  }
  if (this.geqBC > 0) {
    this.capVoltBC = this.volts[0] - this.volts[1];
    this.capCurBC = this.geqBC * this.capVoltBC + this.ceqBC;
  }
  if (this.geqBE > 0) {
    icapBE = this.geqBE * (this.volts[0] - this.volts[2]) + this.ceqBE;
    this.ib += icapBE;
    this.ie -= icapBE;
  }
  if (this.geqBC > 0) {
    icapBC = this.geqBC * (this.volts[0] - this.volts[1]) + this.ceqBC;
    this.ib += icapBC;
    this.ic -= icapBC;
  }
  this.localSubIters = 0;
}
;
_.badIters = 0;
_.beta_0 = 0;
_.capCurBC = 0;
_.capCurBE = 0;
_.capVoltBC = 0;
_.capVoltBE = 0;
_.ceqBC = 0;
_.ceqBE = 0;
_.geqBC = 0;
_.geqBE = 0;
_.gmin = 0;
_.ib = 0;
_.ic = 0;
_.ie = 0;
_.lastvbc = 0;
_.lastvbe = 0;
_.localSubIters = 0;
_.pnp = 0;
_.vcrit = 0;
var globalFlags_0 = 0, lastModelName_1 = 'default';
var Lcom_lushprojects_circuitjs1_client_TransistorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TransistorElm', 21);
function NTransistorElm(){
  TransistorElm_0.call(this, false);
}

defineClass(190, 21, $intern_55, NTransistorElm);
var Lcom_lushprojects_circuitjs1_client_NTransistorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NTransistorElm', 190);
function NandGateElm(xa, ya, xb, yb, f, st){
  AndGateElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(200, 176, $intern_23, NandGateElm);
_.getDumpType = function getDumpType_67(){
  return 151;
}
;
_.isInverting = function isInverting_0(){
  return true;
}
;
var Lcom_lushprojects_circuitjs1_client_NandGateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NandGateElm', 200);
function NoiseElm(xa, ya, xb, yb, f, st){
  RailElm_0.call(this, xa, ya, xb, yb, f, st);
  this.waveform = 6;
}

defineClass(188, 34, $intern_29, NoiseElm);
var Lcom_lushprojects_circuitjs1_client_NoiseElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NoiseElm', 188);
function OrGateElm(xa, ya, xb, yb, f, st){
  GateElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(158, 38, $intern_23, OrGateElm);
_.calcFunction = function calcFunction_0(){
  var f, i;
  f = false;
  for (i = 0; i != this.inputCount; i++)
    f = f | $getInput(this, i);
  return f;
}
;
_.getDumpType = function getDumpType_68(){
  return 152;
}
;
_.getLeadAdjustment = function getLeadAdjustment_0(ix){
  if (this.inputCount > 3 && (ix == 0 || ix == this.inputCount - 1))
    return -0.05;
  if (this.inputCount > 7 && (ix == 1 || ix == this.inputCount - 2))
    return -0.05;
  if (this.inputCount >= 12 && (ix == 2 || ix == this.inputCount - 3))
    return -0.05;
  return 0;
}
;
_.setPoints = function setPoints_47(){
  var triPoints, ww2;
  $setPoints_2(this);
  triPoints = $newPointArray(11);
  $interpPoint2(this.lead1, this.lead2, triPoints[0], triPoints[6], -0.05, this.hs2);
  $interpPoint2(this.lead1, this.lead2, triPoints[1], triPoints[5], 0.3, this.hs2);
  triPoints[3] = this.lead2;
  $interpPoint2(this.lead1, this.lead2, triPoints[2], triPoints[4], 0.7, this.hs2 * 0.81);
  $interpPoint_1(this.lead1, this.lead2, triPoints[7], 0.08);
  if (instanceOf(this, 118)) {
    ww2 = this.ww == 0?this.dn * 2:this.ww * 2;
    $interpPoint2(this.lead1, this.lead2, triPoints[8], triPoints[9], -0.05 - 5 / ww2, this.hs2);
    $interpPoint_1(this.lead1, this.lead2, triPoints[10], 0.08 - 5 / ww2);
  }
  $createPolygon_1(triPoints);
  if (this.isInverting()) {
    $interpPoint(this.point1, this.point2, 0.5 + (this.ww + 4) / this.dn);
    this.lead2 = $interpPoint(this.point1, this.point2, 0.5 + (this.ww + 8) / this.dn);
  }
}
;
var Lcom_lushprojects_circuitjs1_client_OrGateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OrGateElm', 158);
function NorGateElm(xa, ya, xb, yb, f, st){
  OrGateElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(201, 158, $intern_23, NorGateElm);
_.getDumpType = function getDumpType_69(){
  return 153;
}
;
_.isInverting = function isInverting_1(){
  return true;
}
;
var Lcom_lushprojects_circuitjs1_client_NorGateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NorGateElm', 201);
function $clinit_NortonAmpElm(){
  $clinit_NortonAmpElm = emptyMethod;
  modelExternalNodes_1 = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [3, 1, 4]);
}

function NortonAmpElm(x_0, y_0, x2, y2, state){
  $clinit_NortonAmpElm();
  CompositeElm_0.call(this, x_0, y_0, x2, y2, state, modelExternalNodes_1);
  this.flags &= -2;
  this.opheight = 16;
  this.opwidth = 26;
  this.flags = this.flags & -3 | 0;
}

defineClass(232, 65, $intern_14, NortonAmpElm);
_.dumpXml = function dumpXml_53(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
}
;
_.getXmlDumpType = function getXmlDumpType_17(){
  return 'nor';
}
;
_.reset_1 = function reset_34(){
  $reset_2(this);
}
;
_.setPoints = function setPoints_48(){
  var hs, innerBase, innerTip, tris, ww;
  $setPoints(this);
  ww = this.opwidth;
  ww > this.dn / 2 && (ww = round_int(this.dn / 2));
  $calcLeads(this, ww * 2);
  hs = this.opheight * this.dsign;
  (this.flags & 1) != 0 && (hs = -hs);
  this.in1p = $newPointArray(2);
  this.in2p = $newPointArray(2);
  this.textp = $newPointArray(2);
  $interpPoint2(this.point1, this.point2, this.in1p[0], this.in2p[0], 0, hs);
  $interpPoint2(this.lead1, this.lead2, this.in1p[1], this.in2p[1], 0, hs);
  $interpPoint2(this.lead1, this.lead2, this.textp[0], this.textp[1], 0.2, hs);
  tris = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, tris[0], tris[1], 0, hs * 2);
  $createPolygon(tris[0], tris[1], this.lead2);
  new Font;
  new Point_0(this.lead1.x_0, this.lead1.y_0);
  innerTip = new Point;
  innerBase = $newPointArray(2);
  $interpPoint_1(this.in1p[1], this.in2p[1], innerTip, 0.39999999999999997);
  $interpPoint2(this.in1p[1], this.in2p[1], innerBase[0], innerBase[1], 0.6, this.opheight * 0.3);
  $createPolygon(innerTip, innerBase[0], innerBase[1]);
  $setPost(this, 0, this.in1p[0]);
  $setPost(this, 1, this.in2p[0]);
  $setPost(this, 2, this.point2);
}
;
_.opheight = 0;
_.opwidth = 0;
var modelExternalNodes_1;
var Lcom_lushprojects_circuitjs1_client_NortonAmpElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'NortonAmpElm', 232);
function $clinit_OTAElm(){
  $clinit_OTAElm = emptyMethod;
  modelExternalNodes_2 = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [7, 5, 15, 1, 13]);
}

function OTAElm(xx, yy){
  $clinit_OTAElm();
  CompositeElm_1.call(this, xx, yy, modelString_1, modelExternalNodes_2);
  this.posVolt = 9;
  this.negVolt = -9;
  castTo($get_2(this.compElmList, 0), 34).maxVoltage = this.negVolt;
  castTo($get_2(this.compElmList, 1), 34).maxVoltage = this.posVolt;
}

defineClass(133, 65, {4:1, 7:1, 133:1}, OTAElm);
_.dumpXml = function dumpXml_54(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'pv', this.posVolt);
  dumpAttr(elem, 'nv', this.negVolt);
}
;
_.getConnection_0 = function getConnection_29(n1, n2){
  return false;
}
;
_.getDumpType_0 = function getDumpType_70(){
  return 402;
}
;
_.getDumpType = function(){
  return this.getDumpType_0();
}
;
_.reset_1 = function reset_35(){
  $reset_2(this);
}
;
_.setPoints = function setPoints_49(){
  var d1, d2, hs, tris;
  $setPoints(this);
  if (this.dn > 94) {
    this.lead1 = $interpPoint_0(this.point1, this.point2, 1 - 94 / this.dn, 0);
    this.lead2 = this.point2;
    this.point2bis = this.point2;
  }
   else {
    this.lead1 = this.point1;
    this.lead2 = $interpPoint_0(this.point1, this.point2, 94 / this.dn, 0);
    this.point2bis = this.lead2;
  }
  hs = 32 * this.dsign;
  this.in1p = $newPointArray(2);
  this.in2p = $newPointArray(2);
  this.in3p = $newPointArray(2);
  this.in4p = $newPointArray(2);
  this.textp = $newPointArray(2);
  this.bar1 = $newPointArray(2);
  this.bar2 = $newPointArray(2);
  this.circCent = $newPointArray(2);
  $interpPoint2(this.point1, this.point2bis, this.in1p[0], this.in2p[0], 0, hs);
  $interpPoint2(this.lead1, this.lead2, this.in1p[1], this.in2p[1], 0, hs);
  $interpPoint2(this.lead1, this.lead2, this.textp[0], this.textp[1], 0.1, hs);
  this.in3p[0] = this.point1;
  this.in3p[1] = this.lead1;
  this.in4p[0] = $interpPoint_0(this.lead1, this.lead2, $intern_56, 32);
  this.in4p[1] = $interpPoint_0(this.lead1, this.lead2, $intern_56, 8);
  tris = $newPointArray(3);
  $interpPoint2(this.lead1, this.lead2, tris[0], tris[1], 0, 3 * hs / 2 | 0);
  tris[2] = $interpPoint(this.lead1, this.lead2, 0.6808510638297872);
  $createPolygon(tris[0], tris[1], tris[2]);
  this.circCent[0] = $interpPoint_0(this.lead1, this.lead2, 0.898936170212766, 0);
  this.circCent[1] = $interpPoint_0(this.lead1, this.lead2, 0.7819148936170213, 0);
  d1 = $interpPoint(this.in3p[1], this.in1p[1], 0.3333);
  d2 = $interpPoint(this.in3p[1], this.in1p[1], 0.6666);
  $calcArrow(d1, d2, 8, 4);
  $interpPoint2(d1, d2, this.bar1[0], this.bar1[1], 1, 4);
  d1 = $interpPoint(this.in3p[1], this.in2p[1], 0.3333);
  d2 = $interpPoint(this.in3p[1], this.in2p[1], 0.6666);
  $calcArrow(d1, d2, 8, 4);
  $interpPoint2(d1, d2, this.bar2[0], this.bar2[1], 1, 4);
  new Font;
  $setPost(this, 0, this.in1p[0]);
  $setPost(this, 1, this.in2p[0]);
  $setPost(this, 2, this.in3p[0]);
  $setPost(this, 3, this.in4p[0]);
  $setPost(this, 4, this.point2bis);
}
;
_.negVolt = 0;
_.posVolt = 0;
var modelExternalNodes_2, modelString_1 = 'RailElm 4\rRailElm 10\rNTransistorElm 1 2 3\rNTransistorElm 3 1 4\rNTransistorElm 3 3 4\rNTransistorElm 5 6 2\rNTransistorElm 7 8 2\rPTransistorElm 9 6 10\rPTransistorElm 9 9 10\rPTransistorElm 6 12 9\rPTransistorElm 11 8 10\rPTransistorElm 11 11 10\rPTransistorElm 8 13 11\rNTransistorElm 14 14 4\rNTransistorElm 14 12 4\rNTransistorElm 12 13 14\rNTransistorElm 15 15 5\rNTransistorElm 15 15 7';
var Lcom_lushprojects_circuitjs1_client_OTAElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OTAElm', 133);
function OhmMeterElm(xa, ya, xb, yb, st){
  CurrentElm_0.call(this, xa, ya, xb, yb, 0, st);
}

defineClass(163, 50, {4:1, 50:1, 7:1, 163:1}, OhmMeterElm);
_.getDumpType = function getDumpType_71(){
  return 216;
}
;
_.getScopeValue = function getScopeValue_4(x_0){
  return x_0 == 2?(this.volts[1] - this.volts[0]) / this.current_1:x_0 == 3?this.current_1:x_0 == 7?-(this.volts[1] - this.volts[0]) * this.current_1:this.volts[1] - this.volts[0];
}
;
_.setPoints = function setPoints_50(){
  $setPoints_5(this);
  $calcLeads(this, 26);
}
;
var Lcom_lushprojects_circuitjs1_client_OhmMeterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OhmMeterElm', 163);
function $setGain(this$static){
  if ((this$static.flags & 8) != 0)
    return;
  this$static.gain = (this$static.flags & 4) != 0?$intern_48:$intern_46;
}

function $setSize_1(this$static, s){
  this$static.opheight = 8 * s;
  this$static.opwidth = 13 * s;
  this$static.flags = this$static.flags & -3 | (s == 1?2:0);
}

function OpAmpElm(){
  CircuitElm.call(this, 0, 0);
  this.maxOut = 15;
  this.minOut = -15;
  this.gbw = $intern_50;
  this.flags = 8;
  this.gain = $intern_46;
  $setSize_1(this, app.gridSize == 8?1:2);
}

function OpAmpElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.maxOut = 15;
  this.minOut = -15;
  this.gbw = $intern_50;
  try {
    this.maxOut = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.minOut = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.gbw = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.volts[0] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.volts[1] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.gain = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $setSize_1(this, (f & 2) != 0?1:2);
  $setGain(this);
}

defineClass(78, 4, {4:1, 7:1, 78:1}, OpAmpElm, OpAmpElm_0);
_.doStep = function doStep_38(){
  var dx, maxAdj, midpoint, minAdj, vd, x_0;
  vd = this.volts[1] - this.volts[0];
  midpoint = (this.maxOut + this.minOut) * 0.5;
  $wnd.Math.abs(this.lastvd - vd) > 0.1?(sim.converged = false):(this.volts[2] > this.maxOut + 0.1 || this.volts[2] < this.minOut - 0.1) && (sim.converged = false);
  maxAdj = this.maxOut - midpoint;
  minAdj = this.minOut - midpoint;
  if (vd >= maxAdj / this.gain && (this.lastvd >= 0 || $getrand(app, 4) == 1)) {
    dx = $intern_53;
    x_0 = this.maxOut - $intern_53 * maxAdj / this.gain;
  }
   else if (vd <= minAdj / this.gain && (this.lastvd <= 0 || $getrand(app, 4) == 1)) {
    dx = $intern_53;
    x_0 = this.minOut - $intern_53 * minAdj / this.gain;
  }
   else {
    dx = this.gain;
    x_0 = midpoint;
  }
  $stampMatrix_1(this.voltSource_0, this.nodes[0], dx);
  $stampMatrix_1(this.voltSource_0, this.nodes[1], -dx);
  $stampMatrix_1(this.voltSource_0, this.nodes[2], 1);
  $stampRightSide_0(this.voltSource_0, x_0);
  this.lastvd = vd;
}
;
_.dumpXml = function dumpXml_55(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ma', this.maxOut);
  dumpAttr(elem, 'mi', this.minOut);
  dumpAttr(elem, 'ga', this.gain);
}
;
_.getConnection = function getConnection_30(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_25(n){
  if (n == 2)
    return -this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_72(){
  return 97;
}
;
_.getMatrixConnection = function getMatrixConnection_10(n1, n2){
  return true;
}
;
_.getPost = function getPost_19(n){
  return n == 0?this.in1p[0]:n == 1?this.in2p[0]:this.point2;
}
;
_.getPostCount = function getPostCount_52(){
  return 3;
}
;
_.getPower = function getPower_8(){
  return this.volts[2] * this.current_1;
}
;
_.getVoltageDiff = function getVoltageDiff_17(){
  return this.volts[2] - this.volts[1];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_40(){
  return 1;
}
;
_.hasGroundConnection = function hasGroundConnection_17(n1){
  return n1 == 2;
}
;
_.nonLinear_0 = function nonLinear_19(){
  return true;
}
;
_.setPoints = function setPoints_51(){
  var hs, tris, ww;
  $setPoints(this);
  ww = this.opwidth;
  ww > this.dn / 2 && (ww = round_int(this.dn / 2));
  $calcLeads(this, ww * 2);
  hs = this.opheight * this.dsign;
  (this.flags & 1) != 0 && (hs = -hs);
  this.in1p = $newPointArray(2);
  this.in2p = $newPointArray(2);
  this.textp = $newPointArray(2);
  $interpPoint2(this.point1, this.point2, this.in1p[0], this.in2p[0], 0, hs);
  $interpPoint2(this.lead1, this.lead2, this.in1p[1], this.in2p[1], 0, hs);
  $interpPoint2(this.lead1, this.lead2, this.textp[0], this.textp[1], 0.2, hs);
  tris = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, tris[0], tris[1], 0, hs * 2);
  $createPolygon(tris[0], tris[1], this.lead2);
}
;
_.stamp = function stamp_50(){
  $stampMatrix_0(this.nodes[2], this.voltSource_0, 1);
}
;
_.validate = function validate_15(){
  return $validateRailNode(this, 2);
}
;
_.gain = 0;
_.gbw = 0;
_.lastvd = 0;
_.maxOut = 0;
_.minOut = 0;
_.opheight = 0;
_.opwidth = 0;
var Lcom_lushprojects_circuitjs1_client_OpAmpElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OpAmpElm', 78);
function $clinit_OpAmpRealElm(){
  $clinit_OpAmpRealElm = emptyMethod;
  model741ExternalNodes = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [2, 3, 6, 7, 4]);
  lm324ExternalNodes = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [1, 13, 12, 4, 5]);
  lm324v2ExternalNodes = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [2, 1, 5, 3, 4]);
  model741resistances = stampJavaTypeInfo(getClassLiteralForArray(D_classLit, 1), $intern_11, 5, 15, [50, 25, $intern_48, 50000, $intern_48, 5000, 50000, 50, 39000, 7500, 4500]);
}

function $getCapacitor(this$static){
  if (this$static.modelType == 2)
    return null;
  return castTo($get_2(this$static.compElmList, this$static.modelType == 0?20:4), 42);
}

function $init741(this$static){
  var currentMult, i;
  $loadComposite(this$static, null, model741String, model741ExternalNodes);
  $getCapacitor(this$static).capacitance = 3.0E-11 / (this$static.slewRate / 0.6);
  $getCapacitor(this$static).voltdiff = this$static.capValue;
  for (i = 0; i != 11; i++)
    castTo($get_2(this$static.compElmList, 21 + i), 41).resistance = model741resistances[i];
  currentMult = this$static.currentLimit / 0.0231;
  castTo($get_2(this$static.compElmList, 21), 41).resistance /= currentMult;
  castTo($get_2(this$static.compElmList, 22), 41).resistance /= currentMult;
  $setBeta(castTo($get_2(this$static.compElmList, 13), 21), currentMult * 100);
  $setBeta(castTo($get_2(this$static.compElmList, 18), 21), currentMult * 100);
}

function $initModel(this$static){
  var st, st_0, currentMult;
  this$static.flags |= 1;
  switch (this$static.modelType) {
    case 0:
      $init741(this$static);
      break;
    case 1:
      st_0 = new StringTokenizer_0(lm324ModelDump, '/');
      $loadComposite(this$static, st_0, lm324ModelString, lm324ExternalNodes);
      $getCapacitor(this$static).capacitance = 1.0E-11 / (this$static.slewRate / 0.55);
      $getCapacitor(this$static).voltdiff = this$static.capValue;
      currentMult = this$static.currentLimit / 0.0231;
      castTo($get_2(this$static.compElmList, 11), 41).resistance /= currentMult;
      $setBeta(castTo($get_2(this$static.compElmList, 9), 21), currentMult * 100);
      $setBeta(castTo($get_2(this$static.compElmList, 10), 21), currentMult * 100);
      $setBeta(castTo($get_2(this$static.compElmList, 12), 21), currentMult * 100);
      $setBeta(castTo($get_2(this$static.compElmList, 16), 21), currentMult * 100);
      break;
    case 2:
      st = new StringTokenizer_0(lm324v2ModelDump, '/');
      $loadComposite(this$static, st, lm324v2ModelString, lm324v2ExternalNodes);
  }
  $setPoints_13(this$static);
}

function $setPoints_13(this$static){
  var hs, hsswap, railPos, tris, ww;
  $setPoints(this$static);
  ww = 32;
  32 > this$static.dn / 2 && (ww = round_int(this$static.dn / 2));
  $calcLeads(this$static, ww * 2);
  hs = 16 * this$static.dsign;
  hsswap = hs;
  (this$static.flags & 2) != 0 && (hsswap = -hs);
  this$static.in1p = $newPointArray(2);
  this$static.in2p = $newPointArray(2);
  this$static.textp = $newPointArray(2);
  this$static.rail1p = $newPointArray(2);
  this$static.rail2p = $newPointArray(2);
  $interpPoint2(this$static.point1, this$static.point2, this$static.in1p[0], this$static.in2p[0], 0, hsswap);
  $interpPoint2(this$static.lead1, this$static.lead2, this$static.in1p[1], this$static.in2p[1], 0, hsswap);
  $interpPoint2(this$static.lead1, this$static.lead2, this$static.textp[0], this$static.textp[1], 0.2, hsswap);
  railPos = 0.5 - this$static.dn / 2 % app.gridSize / (ww * 2);
  $interpPoint2(this$static.lead1, this$static.lead2, this$static.rail1p[1], this$static.rail2p[1], railPos, hs * 2 * (1 - railPos));
  $interpPoint2(this$static.lead1, this$static.lead2, this$static.rail1p[0], this$static.rail2p[0], railPos, hs * 2);
  tris = $newPointArray(2);
  $interpPoint2(this$static.lead1, this$static.lead2, tris[0], tris[1], 0, hs * 2);
  $createPolygon(tris[0], tris[1], this$static.lead2);
  new Font;
  $setPost(this$static, 0, this$static.in1p[0]);
  $setPost(this$static, 1, this$static.in2p[0]);
  $setPost(this$static, 2, this$static.point2);
  $setPost(this$static, 3, this$static.rail1p[0]);
  $setPost(this$static, 4, this$static.rail2p[0]);
}

function OpAmpRealElm(xa, ya, xb, yb, f, st){
  $clinit_OpAmpRealElm();
  CompositeElm.call(this, xa, ya, xb, yb, f);
  this.slewRate = __parseAndValidateDouble($nextToken(st));
  this.capValue = __parseAndValidateDouble($nextToken(st));
  this.currentLimit = 0.0231;
  this.modelType = 0;
  try {
    this.currentLimit = __parseAndValidateDouble($nextToken(st));
    this.modelType = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $initModel(this);
}

defineClass(233, 65, $intern_14, OpAmpRealElm);
_.dumpXml = function dumpXml_56(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'slr', this.slewRate);
  dumpAttr(elem, 'cl', this.currentLimit);
  dumpAttr_0(elem, 'mt', this.modelType);
}
;
_.getConnection_0 = function getConnection_31(n1, n2){
  return true;
}
;
_.getDumpType_0 = function getDumpType_73(){
  return 409;
}
;
_.getDumpType = function(){
  return this.getDumpType_0();
}
;
_.reset_1 = function reset_36(){
  $reset_2(this);
}
;
_.setPoints = function setPoints_52(){
  $setPoints_13(this);
}
;
_.capValue = 0;
_.currentLimit = 0;
_.modelType = 0;
_.slewRate = 0;
var lm324ExternalNodes, lm324ModelDump = '0 -1 -0 0 10000/0 0.000006/0 1 0 0 100/0 1 0 0 100/0 1e-11 0/0 0.000004/0 0.0001/0 1 0 0 100/0 1 0 0 100/0 1 0 0 100/0 1 0 0 100/0 25/0 -1 0 0 100/0 0.00005/0 -1 0 0 100/0 10000/0 1 0 0 100/0 -1 0 0 10000', lm324ModelString = 'TransistorElm 1 2 3\rCurrentElm 4 3\rTransistorElm 2 2 5\rTransistorElm 2 6 5\rCapacitorElm 6 7\rCurrentElm 4 8\rCurrentElm 4 7\rTransistorElm 8 4 9\rTransistorElm 7 4 10\rTransistorElm 10 4 11\rTransistorElm 11 7 12\rResistorElm 11 12\rTransistorElm 7 5 12\rCurrentElm 12 5\rTransistorElm 6 5 8\rResistorElm 9 5\rTransistorElm 9 7 5\rTransistorElm 13 6 3', lm324v2ExternalNodes, lm324v2ModelDump = '0 40000/0 5e-7/0 380/0 1700/0 5/0 -1 0 0 306 xlm324v2-qpi/0 380/0 1700/0 5/0 -1 0 0 300 xlm324v2-qpa/0 380/0 1700/0 5/0 -1 0 0 306 xlm324v2-qpi/0 380/0 1700/0 5/0 -1 0 0 306 xlm324v2-qpi/0 25/0 1 0 0 100 xlm324v2-qnq/0 25/0 1 0 0 100 xlm324v2-qnq/0 300/0 -1 0 0 100 xlm324v2-qpq/0 25/0 1 0 0 100 xlm324v2-qnq/0 25/0 1 0 0 100 xlm324v2-qnq/0 25/0 1 0 0 100 xlm324v2-qnq/0 25/0 1 0 0 100 xlm324v2-qnq/0 40000/0 18/0 300/0 -1 0 0 100 xlm324v2-qpq/0 25/0 1 0 0 100 xlm324v2-qnq/0 1.2e-7/0 6e-8/0 0.000001/0 300/0 -1 0 0 100 xlm324v2-qpq/0 300/0 -1 0 0 100 xlm324v2-qpq/0 25/0 1 0 0 100 xlm324v2-qnq/0 300/0 -1 0 0 100 xlm324v2-qpq/2 4.8e-12 0 0/0 3/0 3000000000/0 2 -0.00001*(a-b)/0 0 0 -0.00156/0 0.000005/0 450000/0 300/0 -1 0 0 100 xlm324v2-qpq/0 300/0 -1 0 0 100 xlm324v2-qpq/2 8e-12 0 0/2 1e-12 0 0/2 1e-13 0 0/0 300000/2 2.3e-13 0 0/2 7.9e-13 0 0/2 7.9e-13 0 0/0 2 2*(a-b)/2 5e-14 0 0/0 25/0 1 0 0 100 xlm324v2-qnq/0 2 0.0003*(a-b)/0 0.001/0 0 0 -0.25/0 1000000/0 2 1*(a-b)/0 1000000/0 0 0 -0.55/0 1000000', lm324v2ModelString = 'ResistorElm 4 6\rCurrentElm 4 7\rResistorElm 4 29\rResistorElm 8 30\rResistorElm 9 31\rTransistorElm 30 29 31 \rResistorElm 4 32\rResistorElm 2 33\rResistorElm 10 34\rTransistorElm 33 32 34 \rResistorElm 9 35\rResistorElm 9 36\rResistorElm 11 37\rTransistorElm 36 35 37 \rResistorElm 10 38\rResistorElm 10 39\rResistorElm 11 40\rTransistorElm 39 38 40 \rResistorElm 12 41\rTransistorElm 13 41 4 \rResistorElm 13 42\rTransistorElm 13 42 4 \rResistorElm 4 43\rTransistorElm 12 43 14 \rResistorElm 3 44\rTransistorElm 14 44 6 \rResistorElm 15 45\rTransistorElm 6 45 4 \rResistorElm 3 46\rTransistorElm 15 46 16 \rResistorElm 3 47\rTransistorElm 16 47 17 \rResistorElm 17 16\rResistorElm 5 17\rResistorElm 4 48\rTransistorElm 15 48 5 \rResistorElm 15 49\rTransistorElm 17 49 5 \rCurrentElm 18 3\rCurrentElm 19 3\rCurrentElm 20 3\rResistorElm 11 50\rTransistorElm 18 50 3 \rResistorElm 14 51\rTransistorElm 19 51 3 \rResistorElm 5 52\rTransistorElm 7 52 4 \rResistorElm 15 53\rTransistorElm 20 53 3 \rCapacitorElm 21 22\rResistorElm 12 21\rResistorElm 12 15\rVCVSElm 3 0 23 8\rVoltageElm 23 1\rCurrentElm 3 4\rResistorElm 4 3\rResistorElm 12 54\rTransistorElm 9 54 11 \rResistorElm 13 55\rTransistorElm 10 55 11 \rCapacitorElm 12 13\rCapacitorElm 6 15\rCapacitorElm 3 24\rResistorElm 11 24\rCapacitorElm 1 2\rCapacitorElm 2 0\rCapacitorElm 1 0\rVCVSElm 15 0 22 0\rCapacitorElm 5 0\rResistorElm 25 56\rTransistorElm 25 56 0 \rVCCSElm 27 0 4 3\rCurrentElm 0 25\rVoltageElm 25 26\rResistorElm 0 26\rVCVSElm 28 26 27 0\rResistorElm 0 27\rVoltageElm 28 0\rResistorElm 0 28', model741ExternalNodes, model741String = 'NTransistorElm 3 8 9\rNTransistorElm 2 8 10\rPTransistorElm 11 12 9\rPTransistorElm 11 13 10\rNTransistorElm 14 12 1\rNTransistorElm 14 13 5\rNTransistorElm 12 7 14\rPTransistorElm 8 8 7\rPTransistorElm 8 11 7\rNTransistorElm 17 11 16\rNTransistorElm 17 17 4\rPTransistorElm 18 18 7\rPTransistorElm 18 20 7\rNTransistorElm 20 7 25\rNTransistorElm 13 22 24\rNTransistorElm 21 20 22\rNTransistorElm 25 20 6\rNTransistorElm 24 22 23\rPTransistorElm 22 4 15\rNTransistorElm 23 13 4\rCapacitorElm 13 20\rResistorElm 15 6\rResistorElm 6 25\rResistorElm 4 1\rResistorElm 4 14\rResistorElm 4 5\rResistorElm 4 16\rResistorElm 4 24\rResistorElm 4 23\rResistorElm 17 18\rResistorElm 22 21\rResistorElm 21 20\r', model741resistances;
var Lcom_lushprojects_circuitjs1_client_OpAmpRealElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OpAmpRealElm', 233);
function $clinit_OptocouplerElm(){
  $clinit_OptocouplerElm = emptyMethod;
  modelExternalNodes_3 = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 2, 4, 5]);
}

function $setPin_0(this$static, n, px, py, dx, dy, dax, day, sx, sy){
  var pos, xa, ya;
  pos = n % 2;
  if ((this$static.flags & 1024) != 0) {
    dx = -dx;
    dax = -dax;
    px += this$static.cspc2;
    sx = -sx;
  }
  if ((this$static.flags & 2048) != 0) {
    dy = -dy;
    day = -day;
    py += this$static.cspc2;
    sy = -sy;
  }
  xa = px + this$static.cspc2 * dx * pos + sx;
  ya = py + this$static.cspc2 * dy * pos + sy;
  $setPost(this$static, n, new Point_0(xa + dax * this$static.cspc2, ya + day * this$static.cspc2));
  this$static.stubs[n] = new Point_0(xa + dax * this$static.cspc, ya + day * this$static.cspc);
}

function OptocouplerElm(xx, yy){
  var cccs;
  $clinit_OptocouplerElm();
  CompositeElm_1.call(this, xx, yy, modelString_2, modelExternalNodes_3);
  this.ctr = 1;
  this.cspc = 16;
  this.cspc2 = this.cspc * 2;
  this.diode = castTo($get_2(this.compElmList, 0), 35);
  cccs = castTo($get_2(this.compElmList, 1), 112);
  $setExpr(cccs, this.ctr + '*max(0,min(.0001, select(i-.003, (-80000000000*(i)^5+800000000*(i)^4-3000000*(i)^3+5177.2*(i)^2+.2453*(i)-.00005)*1.04/700, (9000000*(i)^5-998113*(i)^4+42174*(i)^3-861.32*(i)^2+9.0836*(i)-.0078)*.945/700)))');
  this.transistor = castTo($get_2(this.compElmList, 2), 21);
  $setBeta(this.transistor, 700);
  this.diode.modelName = 'default-optocoupler-led';
  $setup_0(this.diode);
}

defineClass(134, 65, {4:1, 7:1, 134:1}, OptocouplerElm);
_.dumpXml = function dumpXml_57(doc, elem){
  var model;
  model = this.diode.model;
  model.builtIn || model.dumped || $dumpXml_6(model, doc);
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ctr', this.ctr);
  dumpAttr_1(elem, 'dmo', this.diode.modelName);
}
;
_.dumpXmlModel = function dumpXmlModel_3(doc){
  var model;
  model = this.diode.model;
  model.builtIn || model.dumped || $dumpXml_6(model, doc);
}
;
_.getConnection_0 = function getConnection_32(n1, n2){
  return (n1 / 2 | 0) == (n2 / 2 | 0);
}
;
_.getDumpType_0 = function getDumpType_74(){
  return 407;
}
;
_.getDumpType = function(){
  return this.getDumpType_0();
}
;
_.reset_1 = function reset_37(){
  $reset_2(this);
}
;
_.setPoints = function setPoints_53(){
  var dx, midp, x0, xr, xs, y0, yr, ys;
  $setPoints(this);
  x0 = this.x_0 + this.cspc2;
  y0 = this.y_0;
  xr = x0 - this.cspc;
  yr = y0 - (this.cspc / 2 | 0);
  xs = 2 * this.cspc2;
  ys = 2 * this.cspc2 - this.cspc;
  this.rectPointsX = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [xr, xr + xs, xr + xs, xr]);
  this.rectPointsY = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [yr, yr, yr + ys, yr + ys]);
  $setBbox(this, xr, yr, this.rectPointsX[2], this.rectPointsY[2]);
  this.stubs = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, 4, 0, 1);
  $setPin_0(this, 0, x0, y0, 0, 1, -1, 0, 0, 0);
  $setPin_0(this, 1, x0, y0, 0, 1, -1, 0, 0, 0);
  $setPin_0(this, 2, x0, y0, 0, 1, 1, 0, xs - this.cspc2, 0);
  $setPin_0(this, 3, x0, y0, 0, 1, 1, 0, xs - this.cspc2, 0);
  dx = (this.flags & 1024) != 0?-1:1;
  $setPosition(this.diode, this.posts[0].x_0 + 32 * dx, this.posts[0].y_0, this.posts[1].x_0 + 32 * dx, this.posts[1].y_0);
  this.stubs[0] = $getPost(this.diode, 0);
  this.stubs[1] = $getPost(this.diode, 1);
  midp = (this.posts[2].y_0 + this.posts[3].y_0) / 2 | 0;
  $setFlipped(this.transistor, (this.flags & 2048) != 0);
  $setPosition(this.transistor, this.posts[2].x_0 - 40 * dx, midp, this.posts[2].x_0 - 24 * dx, midp);
  this.stubs[2] = $getPost_2(this.transistor, 1);
  this.stubs[3] = $getPost_2(this.transistor, 2);
}
;
_.cspc = 0;
_.cspc2 = 0;
_.ctr = 0;
var modelExternalNodes_3, modelString_2 = 'DiodeElm 6 1\rCCCSElm 1 2 3 4\rNTransistorElm 3 4 5';
var Lcom_lushprojects_circuitjs1_client_OptocouplerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OptocouplerElm', 134);
function OutputElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.scale = 0;
  try {
    this.scale = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(203, 4, $intern_14, OutputElm);
_.dumpXml = function dumpXml_58(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'sc', this.scale);
}
;
_.getDumpType = function getDumpType_75(){
  return 79;
}
;
_.getPostCount = function getPostCount_53(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_18(){
  return this.volts[0];
}
;
_.setPoints = function setPoints_54(){
  $setPoints(this);
  this.lead1 = new Point;
}
;
_.scale = 0;
var Lcom_lushprojects_circuitjs1_client_OutputElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'OutputElm', 203);
function PDarlingtonElm(xx, yy){
  $clinit_DarlingtonElm();
  DarlingtonElm.call(this, xx, yy, true);
}

defineClass(231, 72, $intern_37, PDarlingtonElm);
var Lcom_lushprojects_circuitjs1_client_PDarlingtonElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'PDarlingtonElm', 231);
function PTransistorElm(){
  TransistorElm_0.call(this, true);
}

defineClass(250, 21, $intern_55, PTransistorElm);
var Lcom_lushprojects_circuitjs1_client_PTransistorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'PTransistorElm', 250);
function PhaseCompElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(245, 10, $intern_18, PhaseCompElm);
_.doStep = function doStep_39(){
  var out;
  out = this.ff1?this.highVoltage:this.ff2?0:-1;
  out != -1?$stampVoltageSource_0(ground, this.nodes[2], this.pins[2].voltSource, out):$stampMatrix_2(this.pins[2].voltSource, this.pins[2].voltSource, 1);
}
;
_.getDumpType = function getDumpType_76(){
  return 161;
}
;
_.getMatrixConnection = function getMatrixConnection_11(n1, n2){
  return true;
}
;
_.getPostCount = function getPostCount_54(){
  return 3;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_41(){
  return 1;
}
;
_.nonLinear_0 = function nonLinear_20(){
  return true;
}
;
_.setupPins = function setupPins_23(){
  this.sizeX = 2;
  this.sizeY = 2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 3, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'I1');
  this.pins[1] = new ChipElm$Pin(this, 1, 2, 'I2');
  this.pins[2] = new ChipElm$Pin(this, 0, 3, 'O');
  this.pins[2].output = true;
}
;
_.stamp = function stamp_51(){
}
;
_.startIteration = function startIteration_14(){
  var v1, v2;
  v1 = this.volts[0] > this.highVoltage / 2;
  v2 = this.volts[1] > this.highVoltage / 2;
  v1 && !this.pins[0].value_0 && (this.ff1 = true);
  v2 && !this.pins[1].value_0 && (this.ff2 = true);
  this.ff1 && this.ff2 && (this.ff1 = this.ff2 = false);
  this.pins[0].value_0 = v1;
  this.pins[1].value_0 = v2;
}
;
_.ff1 = false;
_.ff2 = false;
var Lcom_lushprojects_circuitjs1_client_PhaseCompElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'PhaseCompElm', 245);
function $setupPins_11(this$static){
  var i;
  this$static.sizeX = this$static.bits + 2;
  this$static.sizeY = 3;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, ((this$static.flags & 2) != 0?4:3) + this$static.bits, 0, 1);
  this$static.pins[0] = new ChipElm$Pin(this$static, 1, 2, 'LD');
  this$static.pins[1] = new ChipElm$Pin(this$static, 2, 2, '');
  this$static.pins[1].clock = true;
  this$static.pins[2] = new ChipElm$Pin(this$static, 1, 3, 'Q' + ((this$static.flags & 2) != 0?this$static.bits - 1:this$static.bits));
  this$static.pins[2].output = true;
  if ((this$static.flags & 2) != 0) {
    this$static.pins[3] = new ChipElm$Pin(this$static, 0, 2, 'SER');
    this$static.data_0 != null && this$static.data_0.length > 0 && (this$static.pins[2].value_0 = this$static.data_0[0]);
    this$static.dataPinIndex = 4;
  }
   else {
    this$static.dataPinIndex = 3;
  }
  for (i = 0; i < this$static.bits; i++)
    this$static.pins[this$static.dataPinIndex + i] = new ChipElm$Pin(this$static, this$static.bits - i, 0, 'D' + (this$static.bits - (i + 1)));
  $allocNodes(this$static);
}

function PisoShiftElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.data_0 = initUnidimensionalArray(Z_classLit, $intern_22, 5, 0, 16, 1);
  this.dataIndex = 0;
  this.clockState = false;
  this.loadState = false;
  this.data_0 = initUnidimensionalArray(Z_classLit, $intern_22, 5, this.bits, 16, 1);
  readBits(st, this.data_0);
  $setupPins_11(this);
}

defineClass(241, 10, $intern_18, PisoShiftElm);
_.defaultBitCount = function defaultBitCount_1(){
  return 8;
}
;
_.dumpXml = function dumpXml_59(doc, elem){
  $dumpXml(this, elem);
}
;
_.execute_0 = function execute_13(){
  var i;
  if (this.pins[0].value_0 != this.loadState) {
    this.loadState = this.pins[0].value_0;
    if (this.loadState && this.data_0.length > 0) {
      if ((this.flags & 2) != 0) {
        this.pins[2].value_0 = this.pins[this.dataPinIndex].value_0;
        this.dataIndex = 0;
      }
       else {
        this.dataIndex = -1;
      }
      for (i = 0; i < this.data_0.length; i++)
        this.data_0[i] = this.pins[this.dataPinIndex + i].value_0;
    }
  }
  if (this.pins[1].value_0 != this.clockState) {
    this.clockState = this.pins[1].value_0;
    if (this.clockState) {
      this.dataIndex >= 0 && (this.data_0[this.dataIndex] = (this.flags & 2) != 0 && this.pins[3].value_0);
      ++this.dataIndex;
      this.dataIndex >= this.data_0.length && (this.dataIndex = 0);
      this.pins[2].value_0 = this.data_0[this.dataIndex];
    }
  }
}
;
_.getDumpType = function getDumpType_77(){
  return 186;
}
;
_.getPostCount = function getPostCount_55(){
  return ((this.flags & 2) != 0?4:3) + this.bits;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_42(){
  return 1;
}
;
_.needsBits = function needsBits_8(){
  return true;
}
;
_.reset_0 = function reset_38(){
  $reset_0(this);
  this.data_0 = initUnidimensionalArray(Z_classLit, $intern_22, 5, this.bits, 16, 1);
}
;
_.setupPins = function setupPins_24(){
  $setupPins_11(this);
}
;
_.clockState = false;
_.dataIndex = 0;
_.dataPinIndex = 0;
_.loadState = false;
var Lcom_lushprojects_circuitjs1_client_PisoShiftElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'PisoShiftElm', 241);
function $equals(this$static, other){
  var result, that;
  result = false;
  if (instanceOf(other, 9)) {
    that = castTo(other, 9);
    result = this$static.x_0 == that.x_0 && this$static.y_0 == that.y_0 && this$static.z_0 == that.z_0;
  }
  return result;
}

function $move(this$static, dx, dy){
  this$static.x_0 += dx;
  this$static.y_0 += dy;
}

function Point(){
  this.x_0 = 0;
  this.y_0 = 0;
}

function Point_0(i, j){
  this.x_0 = i;
  this.y_0 = j;
}

function Point_1(i, j, k){
  this.x_0 = i;
  this.y_0 = j;
  this.z_0 = k;
}

defineClass(9, 1, {9:1}, Point, Point_0, Point_1);
_.equals_0 = function equals_1(other){
  return $equals(this, other);
}
;
_.hashCode_0 = function hashCode_2(){
  return 41 * (41 * (41 + this.x_0) + this.y_0) + this.z_0;
}
;
_.toString_0 = function toString_11(){
  if (this.z_0 != 0)
    return 'Point(' + this.x_0 + ',' + this.y_0 + ',' + this.z_0 + ')';
  return 'Point(' + this.x_0 + ',' + this.y_0 + ')';
}
;
_.x_0 = 0;
_.y_0 = 0;
_.z_0 = 0;
var Lcom_lushprojects_circuitjs1_client_Point_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Point', 9);
function PolarCapacitorElm(xa, ya, xb, yb, f, st){
  CapacitorElm_0.call(this, xa, ya, xb, yb, f, st);
  this.maxNegativeVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
}

defineClass(116, 42, {42:1, 4:1, 7:1, 116:1}, PolarCapacitorElm);
_.dumpXml = function dumpXml_60(doc, elem){
  $dumpXml_2(this, elem);
  dumpAttr(elem, 'mv', this.maxNegativeVoltage);
}
;
_.getDumpType = function getDumpType_78(){
  return 209;
}
;
_.getXmlDumpType = function getXmlDumpType_18(){
  return 'pc';
}
;
_.setPoints = function setPoints_55(){
  var f, i, maxI, midI, q;
  $setPoints_4(this);
  f = (this.dn / 2 - 4) / this.dn;
  this.platePoints = $newPointArray(14);
  maxI = this.platePoints.length - 1;
  midI = maxI / 2;
  for (i = 0; i <= maxI; i++) {
    q = (i - midI) * 0.9 / midI;
    this.platePoints[i] = $interpPoint_0(this.plate2[0], this.plate2[1], i / maxI, 5 * (1 - $wnd.Math.sqrt(1 - q * q)));
  }
  this.plusPoint = $interpPoint_0(this.point1, this.point2, f - 8 / this.dn, -10 * this.dsign);
  this.y2 > this.y_0 && (this.plusPoint.y_0 += 4);
  this.y_0 > this.y2 && (this.plusPoint.y_0 += 3);
}
;
_.stepFinished = function stepFinished_15(){
  this.volts[0] - this.volts[1] < 0 && this.volts[0] - this.volts[1] < -this.maxNegativeVoltage && $stop(sim, 'capacitor exceeded max reverse voltage');
  this.voltdiff = this.volts[0] - this.volts[this.capNode2];
  $calculateCurrent(this);
}
;
_.maxNegativeVoltage = 0;
var Lcom_lushprojects_circuitjs1_client_PolarCapacitorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'PolarCapacitorElm', 116);
function $addPoint(this$static, x_0, y_0){
  var newLength;
  if (this$static.npoints >= this$static.xpoints.length || this$static.npoints >= this$static.ypoints.length) {
    newLength = this$static.npoints * 2;
    newLength < 4?(newLength = 4):(newLength & newLength - 1) != 0 && (newLength = highestOneBit(newLength));
    this$static.xpoints = $expand(this$static.xpoints, newLength);
    this$static.ypoints = $expand(this$static.ypoints, newLength);
  }
  this$static.xpoints[this$static.npoints] = x_0;
  this$static.ypoints[this$static.npoints] = y_0;
  ++this$static.npoints;
}

function $expand(in_0, newlen){
  var i, out;
  out = initUnidimensionalArray(I_classLit, $intern_16, 5, newlen, 15, 1);
  for (i = 0; i < in_0.length; i++)
    out[i] = in_0[i];
  return out;
}

function Polygon(){
  this.xpoints = initUnidimensionalArray(I_classLit, $intern_16, 5, 4, 15, 1);
  this.ypoints = initUnidimensionalArray(I_classLit, $intern_16, 5, 4, 15, 1);
}

defineClass(99, 1, {99:1}, Polygon);
_.npoints = 0;
var Lcom_lushprojects_circuitjs1_client_Polygon_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Polygon', 99);
function $setPoints_14(this$static){
  var clen, myLen, offset, soff;
  $setPoints(this$static);
  offset = 0;
  if (abs_0(this$static.dx) > abs_0(this$static.dy) != ((this$static.flags & 2) != 0)) {
    myLen = 2 * app.gridSize * signum(this$static.dx) * (($wnd.Math.abs(this$static.dx) + 2 * app.gridSize - 1) / (2 * app.gridSize) | 0);
    this$static.point2.x_0 = this$static.point1.x_0 + myLen;
    offset = this$static.dx < 0?this$static.dy:-this$static.dy;
    this$static.point2.y_0 = this$static.point1.y_0;
  }
   else {
    myLen = 2 * app.gridSize * signum(this$static.dy) * (($wnd.Math.abs(this$static.dy) + 2 * app.gridSize - 1) / (2 * app.gridSize) | 0);
    if (this$static.dy != 0) {
      this$static.point2.y_0 = this$static.point1.y_0 + myLen;
      offset = this$static.dy > 0?this$static.dx:-this$static.dx;
      this$static.point2.x_0 = this$static.point1.x_0;
    }
  }
  offset == 0 && (offset = (this$static.flags & 4) != 0?-app.gridSize:app.gridSize);
  this$static.dn = distance(this$static.point1, this$static.point2);
  $calcLeads(this$static, 32);
  soff = round_int((this$static.position - 0.5) * 32);
  this$static.post3 = $interpPoint_0(this$static.point1, this$static.point2, 0.5, offset);
  this$static.corner2 = $interpPoint_0(this$static.point1, this$static.point2, soff / this$static.dn + 0.5, offset);
  this$static.arrowPoint = $interpPoint_0(this$static.point1, this$static.point2, soff / this$static.dn + 0.5, 8 * (offset < 0?-1:offset == 0?0:1));
  $interpPoint(this$static.point1, this$static.point2, soff / this$static.dn + 0.5);
  this$static.arrow1 = new Point;
  this$static.arrow2 = new Point;
  clen = (offset < 0?-offset:offset) - 8;
  $interpPoint2(this$static.corner2, this$static.arrowPoint, this$static.arrow1, this$static.arrow2, (clen - 8) / clen, 8);
  new Point;
  new Point;
}

function PotElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.maxResistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.position = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.sliderText = $nextToken(st);
  while ($hasMoreTokens(st))
    this.sliderText += ' ' + $nextToken(st);
}

defineClass(57, 4, {4:1, 7:1, 57:1}, PotElm);
_.calculateCurrent = function calculateCurrent_26(){
  this.current1 = this.resistance1 == 0?0:(this.volts[0] - this.volts[2]) / this.resistance1;
  this.current2 = this.resistance2 == 0?0:(this.volts[1] - this.volts[2]) / this.resistance2;
  this.current3 = -this.current1 - this.current2;
}
;
_.dumpXml = function dumpXml_61(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ma', this.maxResistance);
  dumpAttr(elem, 'po', this.position);
  dumpAttr_1(elem, 'sl', this.sliderText);
  this.link_0 != 0 && dumpAttr_0(elem, 'li', this.link_0);
}
;
_.execute = function execute_14(){
  var ce, ce$iterator, pe;
  $setPoints_14(this);
  if (this.link_0 != 0) {
    for (ce$iterator = new ArrayList$1(app.elmList.arrayList); ce$iterator.i < ce$iterator.this$01.array.length;) {
      ce = castTo($next_0(ce$iterator), 4);
      if (instanceOf(ce, 57) && ce != this) {
        pe = castTo(ce, 57);
        pe.link_0 == this.link_0 && $setPoints_14(pe);
      }
    }
  }
}
;
_.getConnection = function getConnection_33(n1, n2){
  if (this.position == 0)
    return n1 == 0 && n2 == 2 || n1 == 2 && n2 == 0;
  if (this.position == 1)
    return n1 == 1 && n2 == 2 || n1 == 2 && n2 == 1;
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_26(n){
  if (n == 0)
    return -this.current1;
  if (n == 1)
    return -this.current2;
  return -this.current3;
}
;
_.getDumpType = function getDumpType_79(){
  return 174;
}
;
_.getPost = function getPost_20(n){
  return n == 0?this.point1:n == 1?this.point2:this.post3;
}
;
_.getPostCount = function getPostCount_56(){
  return 3;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_43(){
  return this.position == 0 || this.position == 1?1:0;
}
;
_.getXmlDumpType = function getXmlDumpType_19(){
  return 'pt';
}
;
_.isWireEquivalent = function isWireEquivalent_10(){
  return this.position == 0 || this.position == 1;
}
;
_.reset_0 = function reset_39(){
  $reset(this);
}
;
_.setCurrent = function setCurrent_11(vs, c){
  if (this.position == 0) {
    this.current1 = c;
    this.current2 = 0;
  }
   else {
    this.current1 = 0;
    this.current2 = c;
  }
  this.current3 = -this.current1 - this.current2;
}
;
_.setPoints = function setPoints_56(){
  $setPoints_14(this);
}
;
_.setVoltageSource = function setVoltageSource_14(n, v){
  this.voltSource = v;
  this.position == 0?$setNodes(v, this.nodes[0], this.nodes[2]):$setNodes(v, this.nodes[1], this.nodes[2]);
}
;
_.stamp = function stamp_52(){
  this.resistance1 = this.maxResistance * this.position;
  this.resistance2 = this.maxResistance * (1 - this.position);
  this.resistance1 > 0 && $stampResistor(this.nodes[0], this.nodes[2], this.resistance1);
  this.resistance2 > 0 && $stampResistor(this.nodes[2], this.nodes[1], this.resistance2);
  (this.position == 0 || this.position == 1) && $stampVoltageSource_1(this.voltSource);
}
;
_.current1 = 0;
_.current2 = 0;
_.current3 = 0;
_.link_0 = 0;
_.maxResistance = 0;
_.position = 0;
_.resistance1 = 0;
_.resistance2 = 0;
var Lcom_lushprojects_circuitjs1_client_PotElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'PotElm', 57);
function ProbeElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 3);
  this.rmsV = 0;
  this.binaryLevel = 0;
  this.zerocount = 0;
  this.maxV = 0;
  this.minV = 0;
  this.increasingV = true;
  this.decreasingV = true;
  this.meter = 0;
  this.scale = 0;
  this.resistance = 0;
  try {
    this.meter = __parseAndValidateInt($nextToken(st), 10);
    this.scale = __parseAndValidateInt($nextToken(st), 10);
    this.resistance = __parseAndValidateDouble($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(83, 4, {4:1, 7:1, 83:1}, ProbeElm);
_.calculateCurrent = function calculateCurrent_27(){
  this.current_1 = this.resistance == 0?0:(this.volts[0] - this.volts[1]) / this.resistance;
}
;
_.dumpXml = function dumpXml_62(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'me', this.meter);
  dumpAttr_0(elem, 'sc', this.scale);
  dumpAttr(elem, 're', this.resistance);
}
;
_.getConnection = function getConnection_34(n1, n2){
  return this.resistance != 0;
}
;
_.getDumpType = function getDumpType_80(){
  return 112;
}
;
_.setPoints = function setPoints_57(){
  $setPoints(this);
  $interpPoint(this.point1, this.point2, 0.5);
}
;
_.stamp = function stamp_53(){
  this.resistance != 0 && $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.stepFinished = function stepFinished_16(){
  var v;
  ++this.count;
  v = this.volts[0] - this.volts[1];
  this.total += v * v;
  v < 2.5?(this.binaryLevel = 0):(this.binaryLevel = 1);
  if (v > this.maxV && this.increasingV) {
    this.maxV = v;
    this.increasingV = true;
    this.decreasingV = false;
  }
  if (v < this.maxV && this.increasingV) {
    this.lastMaxV = this.maxV;
    sub_1(fromDouble_0(Date.now()), this.periodStart);
    this.periodStart = fromDouble_0(Date.now());
    sub_1(fromDouble_0(Date.now()), this.pulseStart);
    this.minV = v;
    this.increasingV = false;
    this.decreasingV = true;
    this.total = this.total / this.count;
    this.rmsV = $wnd.Math.sqrt(this.total);
    isNaN(this.rmsV) && (this.rmsV = 0);
    this.count = 0;
    this.total = 0;
  }
  if (v < this.minV && this.decreasingV) {
    this.minV = v;
    this.increasingV = false;
    this.decreasingV = true;
  }
  if (v > this.minV && this.decreasingV) {
    this.lastMinV = this.minV;
    this.pulseStart = fromDouble_0(Date.now());
    this.maxV = v;
    this.increasingV = true;
    this.decreasingV = false;
    this.total = this.total / this.count;
    this.rmsV = $wnd.Math.sqrt(this.total);
    isNaN(this.rmsV) && (this.rmsV = 0);
    this.count = 0;
    this.total = 0;
  }
  if (v == 0) {
    ++this.zerocount;
    if (this.zerocount > 5) {
      this.total = 0;
      this.rmsV = 0;
      this.maxV = 0;
      this.minV = 0;
    }
  }
   else {
    this.zerocount = 0;
  }
}
;
_.binaryLevel = 0;
_.count = 0;
_.decreasingV = false;
_.increasingV = false;
_.lastMaxV = 0;
_.lastMinV = 0;
_.maxV = 0;
_.meter = 0;
_.minV = 0;
_.periodStart = 0;
_.pulseStart = 0;
_.resistance = 0;
_.rmsV = 0;
_.scale = 0;
_.total = 0;
_.zerocount = 0;
var Lcom_lushprojects_circuitjs1_client_ProbeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ProbeElm', 83);
function SRAMElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  var a, v;
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.map_0 = new HashMap;
  this.addressBits = __parseAndValidateInt($nextToken(st), 10);
  this.dataBits = __parseAndValidateInt($nextToken(st), 10);
  this.setupPins();
  try {
    while (true) {
      a = __parseAndValidateInt($nextToken(st), 10);
      if (a < 0)
        break;
      v = __parseAndValidateInt($nextToken(st), 10);
      $put(this.map_0, valueOf(a), valueOf(v));
      while (true) {
        v = __parseAndValidateInt($nextToken(st), 10);
        if (v < 0)
          break;
        $put(this.map_0, valueOf(++a), valueOf(v));
      }
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  (this.flags & 2) != 0 && (this.initialMap = new HashMap_1(this.map_0));
}

defineClass(69, 10, {10:1, 4:1, 7:1, 69:1}, SRAMElm);
_.doStep = function doStep_40(){
  var data_0, dataObj, i, outputEnabled, p, writeEnabled;
  writeEnabled = this.volts[0] < this.highVoltage / 2;
  outputEnabled = this.volts[1] < this.highVoltage / 2 && !writeEnabled;
  this.address = 0;
  for (i = 0; i != this.addressBits; i++) {
    this.address |= this.volts[this.addressNodes + i] > this.highVoltage / 2?1 << this.addressBits - 1 - i:0;
  }
  dataObj = castTo($get(this.map_0, valueOf(this.address)), 18);
  data_0 = !dataObj?0:dataObj.value_0;
  for (i = 0; i != this.dataBits; i++) {
    p = this.pins[i + this.dataNodes];
    $updateVoltageSource(p.voltSource, (data_0 & 1 << this.dataBits - 1 - i) == 0?0:this.highVoltage);
    outputEnabled?$stampResistor(this.nodes[this.internalNodes + i], this.nodes[this.dataNodes + i], 1):$stampResistor(this.nodes[this.dataNodes + i], ground, $intern_31);
  }
}
;
_.dumpXml = function dumpXml_63(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'ab', this.addressBits);
  dumpAttr_0(elem, 'db', this.dataBits);
}
;
_.getDumpType = function getDumpType_81(){
  return 413;
}
;
_.getInternalNodeCount = function getInternalNodeCount_10(){
  return this.dataBits;
}
;
_.getMatrixConnection = function getMatrixConnection_12(n1, n2){
  var i;
  for (i = 0; i != this.dataBits; i++)
    if ($comparePair(n1, n2, this.internalNodes + i, this.dataNodes + i))
      return true;
  return false;
}
;
_.getPostCount = function getPostCount_57(){
  return 2 + this.addressBits + this.dataBits;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_44(){
  return this.dataBits;
}
;
_.nonLinear_0 = function nonLinear_21(){
  return true;
}
;
_.reset_0 = function reset_40(){
  $reset_0(this);
  (this.flags & 2) != 0 && !!this.initialMap && (this.map_0 = new HashMap_1(this.initialMap));
}
;
_.setVoltageSource = function setVoltageSource_15(j, vs){
  $setVoltageSource(this, j, vs);
  $setNodes(vs, ground, this.nodes[this.internalNodes + j]);
}
;
_.setupPins = function setupPins_25(){
  var addrY, dataY;
  this.sizeX = 2;
  addrY = this.bitOrder == 2?1:this.addressBits;
  dataY = this.bitOrder == 2?1:this.dataBits;
  this.sizeY = (addrY > dataY?addrY:dataY) + 1;
  this.bits = this.addressBits;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this.getPostCount(), 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'WE');
  this.pins[1] = new ChipElm$Pin(this, 0, 3, 'OE');
  this.addressNodes = 2;
  this.dataNodes = 2 + this.addressBits;
  this.internalNodes = 2 + this.addressBits + this.dataBits;
  $makeBitPins(this, this.addressBits, this.sizeY - addrY, 2, this.addressNodes, 'A', false, false, true);
  $makeBitPins(this, this.dataBits, this.sizeY - dataY, 3, this.dataNodes, 'D', true, false, true);
  $allocNodes(this);
}
;
_.stamp = function stamp_54(){
  var i, p;
  for (i = 0; i != this.dataBits; i++) {
    p = this.pins[i + this.dataNodes];
    $stampVoltageSource(ground, this.nodes[this.internalNodes + i], p.voltSource);
  }
}
;
_.stepFinished = function stepFinished_17(){
  var data_0, i, writeEnabled;
  data_0 = 0;
  writeEnabled = this.volts[0] < this.highVoltage / 2;
  if (!writeEnabled)
    return;
  for (i = 0; i != this.dataBits; i++) {
    data_0 |= this.volts[this.dataNodes + i] > this.highVoltage / 2?1 << this.dataBits - 1 - i:0;
  }
  $put(this.map_0, valueOf(this.address), valueOf(data_0));
}
;
_.address = 0;
_.addressBits = 0;
_.addressNodes = 0;
_.dataBits = 0;
_.dataNodes = 0;
_.internalNodes = 0;
var Lcom_lushprojects_circuitjs1_client_SRAMElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SRAMElm', 69);
function ROMElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  SRAMElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(151, 69, {10:1, 4:1, 7:1, 151:1, 69:1}, ROMElm);
_.doStep = function doStep_41(){
  var data_0, dataObj, i, outputEnabled, p;
  outputEnabled = this.volts[0] < this.highVoltage / 2;
  this.address = 0;
  for (i = 0; i != this.addressBits; i++)
    this.address |= this.volts[this.addressNodes + i] > this.highVoltage / 2?1 << this.addressBits - 1 - i:0;
  dataObj = castTo($get(this.map_0, valueOf(this.address)), 18);
  data_0 = !dataObj?0:dataObj.value_0;
  for (i = 0; i != this.dataBits; i++) {
    p = this.pins[i + this.dataNodes];
    $updateVoltageSource(p.voltSource, (data_0 & 1 << this.dataBits - 1 - i) == 0?0:this.highVoltage);
    outputEnabled?$stampResistor(this.nodes[this.internalNodes + i], this.nodes[this.dataNodes + i], 1):$stampResistor(this.nodes[this.dataNodes + i], ground, $intern_31);
  }
}
;
_.getDumpType = function getDumpType_82(){
  return 436;
}
;
_.getPostCount = function getPostCount_58(){
  return 1 + this.addressBits + this.dataBits;
}
;
_.setupPins = function setupPins_26(){
  var addrY, dataY;
  this.addressBits == 0 && (this.addressBits = this.dataBits = 4);
  this.sizeX = 2;
  addrY = this.bitOrder == 2?1:this.addressBits;
  dataY = this.bitOrder == 2?1:this.dataBits;
  this.sizeY = (addrY > dataY?addrY:dataY) + 1;
  this.bits = this.addressBits;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 1 + this.addressBits + this.dataBits, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'OE');
  this.addressNodes = 1;
  this.dataNodes = 1 + this.addressBits;
  this.internalNodes = 1 + this.addressBits + this.dataBits;
  $makeBitPins(this, this.addressBits, this.sizeY - addrY, 2, this.addressNodes, 'A', false, false, true);
  $makeBitPins(this, this.dataBits, this.sizeY - dataY, 3, this.dataNodes, 'D', true, false, true);
  $allocNodes(this);
}
;
_.stepFinished = function stepFinished_18(){
}
;
var Lcom_lushprojects_circuitjs1_client_ROMElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ROMElm', 151);
function $setBounds(this$static, x_0, y_0, width_0, height){
  this$static.x_0 = x_0;
  this$static.y_0 = y_0;
  this$static.width_0 = width_0;
  this$static.height = height;
}

function Rectangle(){
  this.x_0 = 0;
  this.y_0 = 0;
  this.width_0 = 0;
  this.height = 0;
}

defineClass(132, 1, {132:1}, Rectangle);
_.equals_0 = function equals_2(obj){
  var r;
  if (instanceOf(obj, 132)) {
    r = castTo(obj, 132);
    return this.x_0 == r.x_0 && this.y_0 == r.y_0 && this.width_0 == r.width_0 && this.height == r.height;
  }
  return this === obj;
}
;
_.toString_0 = function toString_12(){
  return 'Rect(' + this.x_0 + ',' + this.y_0 + ',' + this.width_0 + ',' + this.height + ')';
}
;
_.height = 0;
_.width_0 = 0;
_.x_0 = 0;
_.y_0 = 0;
var Lcom_lushprojects_circuitjs1_client_Rectangle_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Rectangle', 132);
function $setPoints_15(this$static){
  var boxSize, boxWScale, i, j, x_0;
  $setPoints(this$static);
  $setupPoles_0(this$static);
  $allocNodes(this$static);
  this$static.dflip = (this$static.flags & 8) != 0?-this$static.dsign:this$static.dsign;
  this$static.openhs = -this$static.dflip * 16;
  $calcLeads(this$static, 32);
  this$static.swposts = initMultidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, [$intern_10, $intern_13], [26, 9], 0, [!this$static.model?1:this$static.model.poleCount, 3], 2);
  this$static.swpoles = initMultidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, [$intern_10, $intern_13], [26, 9], 0, [!this$static.model?1:this$static.model.poleCount, 3], 2);
  for (i = 0; i != (!this$static.model?1:this$static.model.poleCount); i++) {
    for (j = 0; j != 3; j++) {
      setCheck(this$static.swposts[i], j, new Point);
      setCheck(this$static.swpoles[i], j, new Point);
    }
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.swpoles[i][0], 0, -this$static.openhs * 3 * i);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.swpoles[i][1], 1, -this$static.openhs * 3 * i - this$static.openhs);
    $interpPoint_2(this$static.lead1, this$static.lead2, this$static.swpoles[i][2], 1, -this$static.openhs * 3 * i + this$static.openhs);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.swposts[i][0], 0, -this$static.openhs * 3 * i);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.swposts[i][1], 1, -this$static.openhs * 3 * i - this$static.openhs);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.swposts[i][2], 1, -this$static.openhs * 3 * i + this$static.openhs);
  }
  this$static.coilPosts = $newPointArray(2);
  this$static.coilLeads = $newPointArray(2);
  $newPointArray(!this$static.model?1:this$static.model.poleCount);
  x_0 = this$static.model.coilStyle == 2?1:0;
  if (this$static.model.coilStyle != 0) {
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilPosts[0], x_0, this$static.openhs * 2);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilPosts[1], x_0, this$static.openhs * 3);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilLeads[0], 0.5, this$static.openhs * 2);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilLeads[1], 0.5, this$static.openhs * 3);
    boxSize = 56;
  }
   else {
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilPosts[0], 0, this$static.openhs * 2);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilPosts[1], 1, this$static.openhs * 2);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilLeads[0], 0.5 - 16 / this$static.dn, this$static.openhs * 2);
    $interpPoint_2(this$static.point1, this$static.point2, this$static.coilLeads[1], 0.5 + 16 / this$static.dn, this$static.openhs * 2);
    boxSize = 40;
  }
  $newPointArray((!this$static.model?1:this$static.model.poleCount) * 2);
  boxWScale = $wnd.Math.min(0.4, 25 / this$static.dn);
  $interpPoint_2(this$static.point1, this$static.point2, this$static.outline[0], 0.5 - boxWScale, -boxSize * this$static.dflip);
  $interpPoint_2(this$static.point1, this$static.point2, this$static.outline[1], 0.5 + boxWScale, -boxSize * this$static.dflip);
  $interpPoint_2(this$static.point1, this$static.point2, this$static.outline[2], 0.5 + boxWScale, -(this$static.openhs * 3 * (!this$static.model?1:this$static.model.poleCount)) - 24 * this$static.dflip);
  $interpPoint_2(this$static.point1, this$static.point2, this$static.outline[3], 0.5 - boxWScale, -(this$static.openhs * 3 * (!this$static.model?1:this$static.model.poleCount)) - 24 * this$static.dflip);
  this$static.currentOffset1 = distance(this$static.coilPosts[0], this$static.coilLeads[0]);
  this$static.currentOffset1 + distance(this$static.coilLeads[0], this$static.coilLeads[1]);
}

function $setupPoles_0(this$static){
  this$static.nCoil1 = 3 * (!this$static.model?1:this$static.model.poleCount);
  this$static.nCoil2 = this$static.nCoil1 + 1;
  this$static.nCoil3 = this$static.nCoil1 + 2;
  if (this$static.switchCurrent == null || this$static.switchCurrent.length != (!this$static.model?1:this$static.model.poleCount)) {
    this$static.switchCurrent = initUnidimensionalArray(D_classLit, $intern_11, 5, !this$static.model?1:this$static.model.poleCount, 15, 1);
    this$static.switchCurCount = initUnidimensionalArray(D_classLit, $intern_11, 5, !this$static.model?1:this$static.model.poleCount, 15, 1);
  }
}

function RelayElm(xx, yy){
  CircuitElm.call(this, xx, yy);
  this.outline = $newPointArray(4);
  this.modelName = lastModelName_2;
  this.model = getModelWithName_2(this.modelName);
  this.ind = new Inductor(sim);
  $setup_1(this.ind, this.model.inductance, 0, 2);
  this.coilCurrent = 0;
  $setupPoles_0(this);
}

defineClass(81, 4, {4:1, 7:1, 81:1}, RelayElm);
_.calculateCurrent = function calculateCurrent_28(){
  var p, voltdiff;
  voltdiff = this.volts[this.nCoil1] - this.volts[this.nCoil3];
  this.coilCurrent = $calculateCurrent_1(this.ind, voltdiff);
  for (p = 0; p != (!this.model?1:this.model.poleCount); p++) {
    this.i_position == 2?(this.switchCurrent[p] = 0):(this.switchCurrent[p] = (this.volts[p * 3] - this.volts[1 + p * 3 + this.i_position]) / this.model.r_on);
  }
}
;
_.doStep = function doStep_42(){
  var p;
  $doStep_1(this.ind);
  for (p = 0; p != (!this.model?1:this.model.poleCount) * 3; p += 3) {
    if (this.i_position == 0) {
      $stampResistor(this.nodes[p], this.nodes[1 + p], this.model.r_on);
      !!this.model && this.model.pulldown || $stampResistor(this.nodes[p], this.nodes[2 + p], this.model.r_off);
    }
     else if (this.i_position == 1) {
      $stampResistor(this.nodes[p], this.nodes[2 + p], this.model.r_on);
      !!this.model && this.model.pulldown || $stampResistor(this.nodes[p], this.nodes[1 + p], this.model.r_off);
    }
     else {
      $stampResistor(this.nodes[p], this.nodes[1 + p], this.model.r_off);
      $stampResistor(this.nodes[p], this.nodes[2 + p], this.model.r_off);
    }
  }
}
;
_.dumpXml = function dumpXml_64(doc, elem){
  this.model.builtIn || this.model.dumped || $dumpXml_7(this.model, doc);
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_1(elem, 'mo', this.modelName);
}
;
_.dumpXmlModel = function dumpXmlModel_4(doc){
  this.model.builtIn || this.model.dumped || $dumpXml_7(this.model, doc);
}
;
_.getConnection = function getConnection_35(n1, n2){
  if ((n1 / 3 | 0) != (n2 / 3 | 0))
    return false;
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_27(n){
  var k, p;
  if (n < 3 * (!this.model?1:this.model.poleCount)) {
    p = n / 3 | 0;
    k = n % 3;
    if (k == 0)
      return -this.switchCurrent[p];
    if (k == 1 + this.i_position)
      return this.switchCurrent[p];
    return 0;
  }
  if (n == 3 * (!this.model?1:this.model.poleCount))
    return -this.coilCurrent;
  return this.coilCurrent;
}
;
_.getDumpType = function getDumpType_83(){
  return 178;
}
;
_.getInternalNodeCount = function getInternalNodeCount_11(){
  return 1;
}
;
_.getPost = function getPost_21(n){
  if (n < 3 * (!this.model?1:this.model.poleCount))
    return this.swposts[n / 3 | 0][n % 3];
  return this.coilPosts[n - 3 * (!this.model?1:this.model.poleCount)];
}
;
_.getPostCount = function getPostCount_59(){
  return 2 + (!this.model?1:this.model.poleCount) * 3;
}
;
_.getXmlDumpType = function getXmlDumpType_20(){
  return 'rl';
}
;
_.hasGroundConnection = function hasGroundConnection_18(n){
  return !!this.model && this.model.pulldown && n < this.nCoil1;
}
;
_.nonLinear_0 = function nonLinear_22(){
  return true;
}
;
_.reset_0 = function reset_41(){
  var i;
  $reset(this);
  $reset_6(this.ind);
  this.coilCurrent = 0;
  for (i = 0; i != (!this.model?1:this.model.poleCount); i++)
    this.switchCurrent[i] = this.switchCurCount[i] = 0;
  this.d_position = this.i_position = 0;
}
;
_.setPoints = function setPoints_58(){
  $setPoints_15(this);
}
;
_.stamp = function stamp_55(){
  var i;
  $stamp_3(this.ind, this.nodes[this.nCoil1], this.nodes[this.nCoil3]);
  $stampResistor(this.nodes[this.nCoil3], this.nodes[this.nCoil2], this.model.coilR);
  for (i = 0; i != (!this.model?1:this.model.poleCount) * 3; i++)
  ;
  if (!!this.model && this.model.pulldown) {
    for (i = 0; i < (!this.model?1:this.model.poleCount); i++) {
      $stampResistor(this.nodes[1 + i * 3], ground, this.model.r_off);
      $stampResistor(this.nodes[2 + i * 3], ground, this.model.r_off);
    }
  }
}
;
_.startIteration = function startIteration_15(){
  var absCurrent, pmult, c, p;
  if (this.model.switchingTime == 0) {
    $startIteration_0(this.ind, this.volts[this.nCoil1] - this.volts[this.nCoil3]);
    pmult = $wnd.Math.sqrt(2.3);
    c = this.model.onCurrent;
    p = this.coilCurrent * pmult / c;
    this.d_position = $wnd.Math.abs(p * p) - 1.3;
    this.d_position < 0 && (this.d_position = 0);
    this.d_position > 1 && (this.d_position = 1);
    this.d_position < 0.1?(this.i_position = 0):this.d_position > 0.9?(this.i_position = 1):(this.i_position = 2);
    return;
  }
  $startIteration_0(this.ind, this.volts[this.nCoil1] - this.volts[this.nCoil3]);
  absCurrent = $wnd.Math.abs(this.coilCurrent);
  if (this.onState) {
    if (absCurrent < this.model.offCurrent) {
      this.onState = false;
      this.i_position = 2;
    }
     else {
      this.d_position += sim.timeStep_0 / this.model.switchingTime;
      this.d_position >= 1 && (this.d_position = this.i_position = 1);
    }
  }
   else {
    if (absCurrent > this.model.onCurrent) {
      this.onState = true;
      this.i_position = 2;
    }
     else {
      this.d_position -= sim.timeStep_0 / this.model.switchingTime;
      this.d_position <= 0 && (this.d_position = this.i_position = 0);
    }
  }
}
;
_.coilCurrent = 0;
_.currentOffset1 = 0;
_.d_position = 0;
_.dflip = 0;
_.i_position = 0;
_.nCoil1 = 0;
_.nCoil2 = 0;
_.nCoil3 = 0;
_.onState = false;
_.openhs = 0;
var lastModelName_2 = 'default';
var Lcom_lushprojects_circuitjs1_client_RelayElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'RelayElm', 81);
function $dumpXml_7(this$static, doc){
  var elem;
  this$static.dumped = true;
  elem = $createElement(doc, 'rlm');
  dumpAttr_1(elem, 'nm', this$static.name_0);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr(elem, 'in', this$static.inductance);
  dumpAttr(elem, 'ron', this$static.r_on);
  dumpAttr(elem, 'rof', this$static.r_off);
  dumpAttr(elem, 'on', this$static.onCurrent);
  dumpAttr(elem, 'of', this$static.offCurrent);
  dumpAttr(elem, 'coR', this$static.coilR);
  dumpAttr(elem, 'sw', this$static.switchingTime);
  dumpAttr_0(elem, 'cs', this$static.coilStyle);
  this$static.poleCount != 1 && dumpAttr_0(elem, 'po', this$static.poleCount);
  this$static.showBox && (checkAttr(elem, 'sb') , $setAttribute(elem, 'sb', '1'));
  this$static.pulldown && (checkAttr(elem, 'pd') , $setAttribute(elem, 'pd', '1'));
  $appendChild(castTo(build(getDocumentElement(doc.jsObject)), 55), elem);
}

function RelayModel(){
  this.inductance = 0.2;
  this.r_on = 0.05;
  this.r_off = $intern_50;
  this.onCurrent = 0.02;
  this.offCurrent = 0.015;
  this.coilR = 20;
  this.switchingTime = 0.005;
  this.coilStyle = 0;
  this.showBox = true;
  this.pulldown = true;
}

function addDefaultModel_0(name_0, rm){
  $putStringValue(modelMap_1, name_0, rm);
  rm.builtIn = true;
  rm.name_0 = name_0;
}

function createModelMap_0(){
  var m2, m3;
  if (modelMap_1)
    return;
  modelMap_1 = new HashMap;
  addDefaultModel_0('default', new RelayModel);
  m2 = new RelayModel;
  m2.poleCount = 2;
  addDefaultModel_0('default-2-poles', m2);
  m3 = new RelayModel;
  m3.poleCount = 3;
  addDefaultModel_0('default-3-poles', m3);
}

function getModelWithName_2(name_0){
  var lm;
  createModelMap_0();
  lm = castTo($getStringValue(modelMap_1, name_0), 104);
  if (lm)
    return lm;
  lm = new RelayModel;
  lm.name_0 = name_0;
  $putStringValue(modelMap_1, name_0, lm);
  return lm;
}

defineClass(104, 1, {7:1, 104:1, 106:1}, RelayModel);
_.builtIn = false;
_.coilR = 0;
_.coilStyle = 0;
_.dumped = false;
_.flags = 0;
_.inductance = 0;
_.offCurrent = 0;
_.onCurrent = 0;
_.poleCount = 1;
_.pulldown = false;
_.r_off = 0;
_.r_on = 0;
_.showBox = false;
_.switchingTime = 0;
var modelMap_1;
var Lcom_lushprojects_circuitjs1_client_RelayModel_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'RelayModel', 104);
function $setResistance(this$static, r){
  this$static.resistance = r;
}

function ResistorElm(){
  CircuitElm.call(this, 0, 0);
  this.resistance = $intern_48;
}

function ResistorElm_0(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.resistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
}

defineClass(41, 4, {4:1, 7:1, 41:1}, ResistorElm, ResistorElm_0);
_.calculateCurrent = function calculateCurrent_29(){
  this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance;
}
;
_.dumpXml = function dumpXml_65(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'r', this.resistance);
}
;
_.getDumpType = function getDumpType_84(){
  return 114;
}
;
_.setPoints = function setPoints_59(){
  $setPoints(this);
  $calcLeads(this, 32);
  new Point;
  new Point;
}
;
_.stamp = function stamp_56(){
  $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_ResistorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ResistorElm', 41);
function $setupPins_12(this$static){
  var i, ii;
  this$static.sizeX = this$static.bits > 2?this$static.bits:2;
  this$static.sizeY = 2;
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, (this$static.flags & 2) != 0 && this$static.bits >= 3?this$static.bits + 3:this$static.bits + 2, 0, 1);
  this$static.pins[0] = new ChipElm$Pin(this$static, 1, 2, '');
  this$static.pins[0].clock = true;
  this$static.pins[1] = new ChipElm$Pin(this$static, this$static.sizeX - 1, 1, 'R');
  for (i = 0; i != this$static.bits; i++) {
    ii = i + 2;
    this$static.pins[ii] = new ChipElm$Pin(this$static, i, 0, 'Q' + i);
    this$static.pins[ii].output = this$static.pins[ii].state = true;
  }
  if ((this$static.flags & 2) != 0 && this$static.bits >= 3) {
    this$static.clockInhibit = this$static.pins.length - 1;
    this$static.pins[this$static.clockInhibit] = new ChipElm$Pin(this$static, 1, 1, 'CE');
  }
   else 
    this$static.clockInhibit = -1;
  $allocNodes(this$static);
}

function RingCounterElm(){
  $clinit_ChipElm();
  ChipElm.call(this, 0, 0);
  this.flags |= 2;
  $setupPins_12(this);
}

function RingCounterElm_0(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.justLoaded = true;
}

defineClass(152, 10, {10:1, 4:1, 7:1, 152:1}, RingCounterElm, RingCounterElm_0);
_.defaultBitCount = function defaultBitCount_2(){
  return 10;
}
;
_.execute_0 = function execute_15(){
  var i, running;
  if (this.justLoaded) {
    this.justLoaded = false;
    return;
  }
  running = true;
  (this.flags & 2) != 0 && this.bits >= 3 && this.pins[this.clockInhibit].value_0 && (running = false);
  for (i = 0; i != this.bits; i++)
    if (this.pins[i + 2].value_0)
      break;
  if (this.pins[0].value_0 && !this.lastClock && running) {
    i < this.bits && (this.pins[i++ + 2].value_0 = false);
    i %= this.bits;
    this.pins[i + 2].value_0 = true;
  }
  if (this.pins[1].value_0 != ((this.flags & 4) == 0) || i == this.bits) {
    for (i = 1; i != this.bits; i++)
      this.pins[i + 2].value_0 = false;
    this.pins[2].value_0 = true;
  }
  this.lastClock = this.pins[0].value_0;
}
;
_.getDumpType = function getDumpType_85(){
  return 163;
}
;
_.getPostCount = function getPostCount_60(){
  return (this.flags & 2) != 0 && this.bits >= 3?this.bits + 3:this.bits + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_45(){
  return this.bits;
}
;
_.needsBits = function needsBits_9(){
  return true;
}
;
_.setupPins = function setupPins_27(){
  $setupPins_12(this);
}
;
_.clockInhibit = 0;
_.justLoaded = false;
var Lcom_lushprojects_circuitjs1_client_RingCounterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'RingCounterElm', 152);
function SCRElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.gresistance = 50;
  this.holdingI = 0.0082;
  this.triggerI = $intern_32;
  try {
    this.lastvac = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.lastvag = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.volts[0] = 0;
    this.volts[1] = -this.lastvac;
    this.volts[2] = -this.lastvag;
    this.triggerI = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.holdingI = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.gresistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.diode = new Diode(sim);
  $setup(this.diode, getModelWithName_1('default'));
  this.aresistance = 1;
}

defineClass(97, 4, {4:1, 7:1, 97:1}, SCRElm);
_.calculateCurrent = function calculateCurrent_30(){
  this.ig = (this.volts[2] - this.volts[1]) / this.gresistance;
  this.ia = (this.volts[0] - this.volts[3]) / this.aresistance;
  this.ic = -this.ig - this.ia;
}
;
_.doStep = function doStep_43(){
  var iamult, icmult, vac, vag;
  vac = this.volts[0] - this.volts[1];
  vag = this.volts[0] - this.volts[2];
  ($wnd.Math.abs(vac - this.lastvac) > $intern_32 || $wnd.Math.abs(vag - this.lastvag) > $intern_32) && (sim.converged = false);
  this.lastvac = vac;
  this.lastvag = vag;
  $doStep_0(this.diode, this.volts[3] - this.volts[1]);
  icmult = 1 / this.triggerI;
  iamult = 1 / this.holdingI - icmult;
  this.aresistance = -icmult * this.ic + this.ia * iamult > 1?0.0105:$intern_50;
  $stampResistor(this.nodes[0], this.nodes[3], this.aresistance);
}
;
_.dumpXml = function dumpXml_66(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'tr', this.triggerI);
  dumpAttr(elem, 'ho', this.holdingI);
  dumpAttr(elem, 'gr', this.gresistance);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_28(n){
  if (n == 0)
    return -this.ia;
  if (n == 1)
    return -this.ic;
  return -this.ig;
}
;
_.getDumpType = function getDumpType_86(){
  return 177;
}
;
_.getInternalNodeCount = function getInternalNodeCount_12(){
  return 1;
}
;
_.getPost = function getPost_22(n){
  return n == 0?this.point1:n == 1?this.point2:this.gate[1];
}
;
_.getPostCount = function getPostCount_61(){
  return 3;
}
;
_.getPower = function getPower_9(){
  return (this.volts[0] - this.volts[2]) * this.ia + (this.volts[1] - this.volts[2]) * this.ic;
}
;
_.nonLinear_0 = function nonLinear_23(){
  return true;
}
;
_.reset_0 = function reset_42(){
  this.volts[0] = this.volts[1] = this.volts[2] = 0;
  this.diode.lastvoltdiff = 0;
  this.lastvag = this.lastvac = 0;
}
;
_.setPoints = function setPoints_60(){
  var gatelen, leadlen, pa;
  $setPoints(this);
  this.dir_0 = 0;
  if (abs_0(this.dx) > abs_0(this.dy)) {
    this.dir_0 = -sign_0(this.dx) * sign_0(this.dy);
    (this.flags & 1) != 0 && (this.dn = abs_0(this.dx));
    this.point2.y_0 = this.point1.y_0;
  }
   else {
    this.dir_0 = sign_0(this.dy) * sign_0(this.dx);
    (this.flags & 1) != 0 && (this.dn = abs_0(this.dy));
    this.point2.x_0 = this.point1.x_0;
  }
  this.dir_0 == 0 && (this.dir_0 = 1);
  $calcLeads(this, 16);
  this.cathode = $newPointArray(2);
  pa = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, pa[0], pa[1], 0, 8);
  $interpPoint2(this.lead1, this.lead2, this.cathode[0], this.cathode[1], 1, 8);
  $createPolygon(pa[0], pa[1], this.lead2);
  this.gate = $newPointArray(2);
  leadlen = (this.dn - 16) / 2;
  gatelen = app.gridSize;
  gatelen = round_int(gatelen + leadlen % app.gridSize);
  if (leadlen < gatelen) {
    this.x2 = this.x_0;
    this.y2 = this.y_0;
    return;
  }
  $interpPoint_2(this.lead2, this.point2, this.gate[0], gatelen / leadlen, gatelen * this.dir_0);
  $interpPoint_2(this.lead2, this.point2, this.gate[1], gatelen / leadlen, app.gridSize * 2 * this.dir_0);
  this.gate[1].x_0 = $snapGrid(this.gate[1].x_0);
  this.gate[1].y_0 = $snapGrid(this.gate[1].y_0);
}
;
_.stamp = function stamp_57(){
  $stampResistor(this.nodes[2], this.nodes[1], this.gresistance);
  $stamp_0(this.diode, this.nodes[3], this.nodes[1]);
}
;
_.aresistance = 0;
_.dir_0 = 0;
_.gresistance = 0;
_.holdingI = 0;
_.ia = 0;
_.ic = 0;
_.ig = 0;
_.lastvac = 0;
_.lastvag = 0;
_.triggerI = 0;
var Lcom_lushprojects_circuitjs1_client_SCRElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SCRElm', 97);
function SchmittElm(xa, ya, xb, yb, f, st){
  InvertingSchmittElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(237, 103, $intern_52, SchmittElm);
_.doStep = function doStep_44(){
  var maxStep, out;
  if (this.state) {
    if (this.volts[0] > this.upperTrigger) {
      this.state = false;
      out = this.logicOnLevel;
    }
     else {
      out = this.logicOffLevel;
    }
  }
   else {
    if (this.volts[0] < this.lowerTrigger) {
      this.state = true;
      out = this.logicOffLevel;
    }
     else {
      out = this.logicOnLevel;
    }
  }
  maxStep = this.slewRate * sim.timeStep_0 * $intern_49;
  out = $wnd.Math.max($wnd.Math.min(this.lastOutputVoltage + maxStep, out), this.lastOutputVoltage - maxStep);
  $updateVoltageSource(this.voltSource_0, out);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_29(n){
  if (n == 1)
    return this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_87(){
  return 182;
}
;
_.setPoints = function setPoints_61(){
  var triPoints, ww;
  $setPoints_9(this);
  ww = 16;
  16 > this.dn / 2 && (ww = round_int(this.dn / 2));
  this.lead1 = $interpPoint(this.point1, this.point2, 0.5 - ww / this.dn);
  this.lead2 = $interpPoint(this.point1, this.point2, 0.5 + (ww - 3) / this.dn);
  triPoints = $newPointArray(3);
  $interpPoint2(this.lead1, this.lead2, triPoints[0], triPoints[1], 0, 16);
  triPoints[2] = $interpPoint(this.point1, this.point2, 0.5 + (ww - 5) / this.dn);
  $createPolygon_1(triPoints);
}
;
_.startIteration = function startIteration_16(){
  this.lastOutputVoltage = this.volts[1];
}
;
_.lastOutputVoltage = 0;
var Lcom_lushprojects_circuitjs1_client_SchmittElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SchmittElm', 237);
function $nextBit(this$static){
  if (this$static.data_0.length > 0 && this$static.bitCount > 0) {
    if (this$static.bitPosition >= this$static.bitCount) {
      if ((this$static.flags & 4) != 0) {
        this$static.pins[1].value_0 = false;
        return;
      }
      this$static.bitPosition = 0;
    }
    this$static.pins[1].value_0 = (this$static.data_0[this$static.bitPosition / 32 | 0] & 1 << this$static.bitPosition % 32) != 0;
    ++this$static.bitPosition;
  }
   else {
    this$static.pins[1].value_0 = false;
  }
}

function SeqGenElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  var i, newData, oldData;
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.bitPosition = 0;
  this.bitCount = 0;
  this.clockstate = false;
  try {
    if ((this.flags & 2) == 0) {
      this.flags |= 2;
      oldData = __parseAndValidateInt($nextToken(st), 10) << 24 >> 24;
      newData = 0;
      for (i = 0; i < 32; i++)
        newData = (newData | oldData & (-2147483647 >> i != 0?1 << i:0)) << 24 >> 24;
      this.bitCount = 8;
      this.data_0 = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [newData]);
    }
     else {
      this.bitCount = __parseAndValidateInt($nextToken(st), 10);
      this.data_0 = initUnidimensionalArray(I_classLit, $intern_16, 5, (this.bitCount / 32 | 0) + (this.bitCount % 32 != 0?1:0), 15, 1);
      for (i = 0; i < this.data_0.length; i++)
        this.data_0[i] = __parseAndValidateInt($nextToken(st), 10);
    }
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 153))
      throw toJs($e0);
  }
  this.bitCount > this.data_0.length * 32 && (this.bitCount = this.data_0.length * 32);
}

defineClass(242, 10, $intern_18, SeqGenElm);
_.dumpXml = function dumpXml_67(doc, elem){
  var i, s;
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'bc', this.bitCount);
  s = '';
  for (i = 0; i < this.data_0.length; i++) {
    i > 0 && (s += ' ');
    s += this.data_0[i];
  }
  dumpAttr_1(elem, 'dt', s);
}
;
_.execute_0 = function execute_16(){
  if ((this.flags & 8) != 0 && this.pins[2].value_0) {
    this.bitPosition = 0;
    this.clockstate = this.pins[0].value_0;
    $nextBit(this);
  }
   else {
    if (this.pins[0].value_0 != this.clockstate) {
      this.clockstate = this.pins[0].value_0;
      this.clockstate && $nextBit(this);
    }
  }
}
;
_.getDumpType = function getDumpType_88(){
  return 188;
}
;
_.getPostCount = function getPostCount_62(){
  return (this.flags & 8) != 0?3:2;
}
;
_.getVoltageDiff = function getVoltageDiff_19(){
  return this.volts[1];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_46(){
  return 1;
}
;
_.reset_0 = function reset_43(){
  $reset_0(this);
  this.bitPosition = 0;
}
;
_.setupPins = function setupPins_28(){
  this.sizeX = 2;
  this.sizeY = 2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, (this.flags & 8) != 0?3:2, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, '');
  this.pins[0].clock = true;
  this.pins[1] = new ChipElm$Pin(this, 1, 3, 'Q');
  this.pins[1].output = true;
  (this.flags & 8) != 0 && (this.pins[2] = new ChipElm$Pin(this, 1, 2, 'R'));
}
;
_.bitCount = 0;
_.bitPosition = 0;
_.clockstate = false;
var Lcom_lushprojects_circuitjs1_client_SeqGenElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SeqGenElm', 242);
function $clinit_SevenSegDecoderElm(){
  $clinit_SevenSegDecoderElm = emptyMethod;
  $clinit_ChipElm();
  symbols = stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 2), $intern_10, 14, 0, [stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, true, true, false, false, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, true, true, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, true, true, false, false, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, true, true, false, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, true, true, true, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, false, false, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, false, false, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, false, true, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, false, true, true, true, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, true, true, true, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, true, true, true, true, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, true, true, true, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, false, true, true, true])]);
  symbols14 = stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 2), $intern_10, 14, 0, [stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false, false, true, false, false, false, true, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, true, true, false, false, false, false, false, true, false, false, false, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, true, true, false, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, false, false, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, true, true, false, false, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, true, true, false, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, true, true, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, false, false, false, false, false, true, false, false, true, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, false, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, false, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, false, false, false, true, false, true, false, true, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, true, true, true, false, false, false, false, false, false, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, false, false, false, true, false, false, false, true, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, true, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, false, false, false, true, true, false, false, false, true, false, false, false, true])]);
  symbols16 = stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 2), $intern_10, 14, 0, [stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, true, true, false, false, true, false, false, false, true, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, false, true, true, false, false, false, false, false, false, true, false, false, false, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, false, true, true, true, false, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false, false, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [false, false, true, true, false, false, false, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, true, true, true, false, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, true, true, true, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, false, false, false, false, false, false, false, true, false, false, true, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, false, false, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false, false, false, true, false, true, false, true, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, false, true, true, true, true, false, false, false, false, false, false, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, true, true, true, true, false, false, false, true, false, false, false, true, false, false]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, false, true, true, true, true, false, false, false, true, false, false, false, true]), stampJavaTypeInfo(getClassLiteralForArray(Z_classLit, 1), $intern_22, 5, 16, [true, true, false, false, false, false, true, true, false, false, false, true, false, false, false, true])]);
}

function $getSegmentCount(this$static){
  if (this$static.segmentType == 1)
    return 14;
  if (this$static.segmentType == 2)
    return 16;
  return 7;
}

function $setupPins_13(this$static){
  var i, inputPinsY, outputPinsY, segCount, segCount0;
  segCount0 = $getSegmentCount(this$static);
  this$static.bits = 4;
  this$static.sizeX = 3;
  inputPinsY = this$static.bitOrder == 2?1:4;
  outputPinsY = this$static.bitOrder == 2?1:segCount0;
  this$static.sizeY = $wnd.Math.max(outputPinsY, inputPinsY + ((this$static.flags & 2) != 0?1:0));
  this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, (segCount = $getSegmentCount(this$static) , segCount + 4 + ((this$static.flags & 2) != 0?1:0)), 0, 1);
  $makeBitPins(this$static, 4, 0, 2, segCount0, 'I', false, false, true);
  if (this$static.bitOrder == 2) {
    $makeBitPins(this$static, segCount0, 0, 3, 0, 'seg', true, false, false);
  }
   else {
    for (i = 0; i < segCount0; i++) {
      this$static.pins[i] = new ChipElm$Pin(this$static, i, 3, String.fromCharCode(97 + i & $intern_15));
      this$static.pins[i].output = true;
    }
  }
  (this$static.flags & 2) != 0 && (this$static.pins[segCount0 + 4] = new ChipElm$Pin(this$static, inputPinsY, 2, 'BI'));
  $allocNodes(this$static);
}

function SevenSegDecoderElm(xa, ya, xb, yb, f, st){
  $clinit_SevenSegDecoderElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  try {
    this.segmentType = __parseAndValidateInt($nextToken(st), 10);
    $setupPins_13(this);
    $setPoints_0(this);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(144, 10, {10:1, 4:1, 7:1, 144:1}, SevenSegDecoderElm);
_.dumpXml = function dumpXml_68(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'sgt', this.segmentType);
}
;
_.execute_0 = function execute_17(){
  var en, i, input_0, segCount, sym;
  segCount = $getSegmentCount(this);
  input_0 = 0;
  this.pins[segCount].value_0 && (input_0 += 8);
  this.pins[segCount + 1].value_0 && (input_0 += 4);
  this.pins[segCount + 2].value_0 && (input_0 += 2);
  this.pins[segCount + 3].value_0 && (input_0 += 1);
  en = true;
  (this.flags & 2) != 0 && !this.pins[segCount + 4].value_0 && (en = false);
  if (!en || input_0 == 15 && (this.flags & 4) != 0) {
    for (i = 0; i != segCount; i++) {
      this.pins[i].output || (console.log('pin ' + i + ' is not an output!') , undefined);
      this.pins[i].value_0 = false;
    }
  }
   else {
    sym = segCount == 14?symbols14:segCount == 16?symbols16:symbols;
    for (i = 0; i < segCount; i++)
      $writeOutput(this, i, sym[input_0][i]);
  }
}
;
_.getDumpType = function getDumpType_89(){
  return 197;
}
;
_.getPostCount = function getPostCount_63(){
  var segCount;
  return segCount = $getSegmentCount(this) , segCount + 4 + ((this.flags & 2) != 0?1:0);
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_47(){
  return $getSegmentCount(this);
}
;
_.needsBits = function needsBits_10(){
  return false;
}
;
_.setupPins = function setupPins_29(){
  $setupPins_13(this);
}
;
_.segmentType = 0;
var symbols, symbols14, symbols16;
var Lcom_lushprojects_circuitjs1_client_SevenSegDecoderElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SevenSegDecoderElm', 144);
function $setPinCount(this$static){
  this$static.segmentCount = this$static.baseSegmentCount;
  this$static.extraSegment > 0 && ++this$static.segmentCount;
  if (this$static.diodeDirection == 0) {
    this$static.pinCount = this$static.segmentCount;
    this$static.commonPin = -1;
  }
   else {
    this$static.pinCount = this$static.segmentCount + 1;
    this$static.commonPin = this$static.pinCount - 1;
  }
  $allocNodes(this$static);
  $setupPins_14(this$static);
  $setPoints_0(this$static);
}

function $setupPins_14(this$static){
  var backwardCompatibility, i, s, segmentPinsOnLeftSide, side;
  if (this$static.pinCount == 0)
    return;
  new Color(30, 0, 0);
  new Color(245, 245, 245);
  this$static.bits = this$static.segmentCount;
  if (this$static.bitOrder == 2) {
    this$static.sizeX = this$static.baseSegmentCount == 7?4:5;
    this$static.sizeY = this$static.baseSegmentCount == 7?4:6;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.pinCount, 0, 1);
    $makeBitPins(this$static, this$static.segmentCount, 0, 2, 0, 'I', false, false, false);
    this$static.commonPin > 0 && (this$static.pins[this$static.commonPin] = new ChipElm$Pin(this$static, 1, 2, this$static.diodeDirection == 1?'gnd':'Vcc'));
  }
   else {
    segmentPinsOnLeftSide = (this$static.baseSegmentCount + 1) / 2 | 0;
    this$static.sizeY = segmentPinsOnLeftSide;
    if (this$static.baseSegmentCount == 7) {
      this$static.sizeX = 4;
      this$static.pinCount > 7 && (this$static.sizeX = 5);
    }
     else 
      this$static.sizeX = 5;
    this$static.pinCount > this$static.sizeY * 2 && ++this$static.sizeY;
    this$static.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this$static.pinCount, 0, 1);
    for (i = 0; i != segmentPinsOnLeftSide; i++)
      this$static.pins[i] = new ChipElm$Pin(this$static, i, 2, String.fromCharCode(97 + i & $intern_15));
    backwardCompatibility = this$static.segmentCount == 7 && this$static.diodeDirection == 0 && this$static.extraSegment == 0;
    s = backwardCompatibility?1:0;
    for (; i != this$static.segmentCount; i++)
      this$static.pins[i] = new ChipElm$Pin(this$static, s++, backwardCompatibility?1:3, String.fromCharCode(97 + i & $intern_15));
    this$static.extraSegment == 1 && (this$static.pins[this$static.segmentCount - 1].text_0 = 'dp');
    if (this$static.commonPin > 0) {
      side = 3;
      if (this$static.segmentCount != 7) {
        side = 2;
        s = segmentPinsOnLeftSide;
      }
      this$static.pins[this$static.commonPin] = new ChipElm$Pin(this$static, s++, side, this$static.diodeDirection == 1?'gnd':'Vcc');
    }
  }
}

function SevenSegElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.baseSegmentCount = this.segmentCount = 7;
  this.diodeDirection = 0;
  try {
    this.baseSegmentCount = __parseAndValidateInt($nextToken(st), 10);
    this.extraSegment = __parseAndValidateInt($nextToken(st), 10);
    this.diodeDirection = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  $setPinCount(this);
}

defineClass(91, 10, {10:1, 4:1, 7:1, 91:1}, SevenSegElm);
_.calculateCurrent = function calculateCurrent_31(){
  var i, i0;
  if (this.diodeDirection == 0 || this.diodes == null) {
    for (i0 = 0; i0 != this.pinCount; i0++)
      this.pins[i0].current_0 = 0;
    return;
  }
  this.pins[this.commonPin].current_0 = 0;
  for (i = 0; i != this.segmentCount; i++) {
    this.pins[i].current_0 = -this.diodeDirection * $calculateCurrent_0(this.diodes[i], this.diodeDirection * (this.volts[i] - this.volts[this.commonPin]));
    this.pins[this.commonPin].current_0 -= this.pins[i].current_0;
  }
}
;
_.doStep = function doStep_45(){
  var i;
  $doStep(this);
  if (this.diodeDirection == 0)
    return;
  for (i = 0; i != this.segmentCount; i++)
    $doStep_0(this.diodes[i], this.diodeDirection * (this.volts[i] - this.volts[this.commonPin]));
}
;
_.dumpXml = function dumpXml_69(doc, elem){
  $dumpXml(this, elem);
  dumpAttr_0(elem, 'ba', this.baseSegmentCount);
  dumpAttr_0(elem, 'ex', this.extraSegment);
  dumpAttr_0(elem, 'di', this.diodeDirection);
}
;
_.getConnection = function getConnection_36(n1, n2){
  return this.diodeDirection != 0;
}
;
_.getDumpType = function getDumpType_90(){
  return 157;
}
;
_.getPostCount = function getPostCount_64(){
  return this.pinCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_48(){
  return 0;
}
;
_.getXmlDumpType = function getXmlDumpType_21(){
  return 'ssd';
}
;
_.nonLinear_0 = function nonLinear_24(){
  return this.diodeDirection != 0;
}
;
_.setupPins = function setupPins_30(){
  $setupPins_14(this);
}
;
_.stamp = function stamp_58(){
  var i, model;
  $stamp(this);
  if (this.diodeDirection == 0)
    return;
  this.diodes = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Diode_2_classLit, $intern_10, 32, this.segmentCount, 0, 1);
  model = getModelWithName_1('default-led');
  for (i = 0; i != this.segmentCount; i++) {
    this.diodes[i] = new Diode(sim);
    $setup(this.diodes[i], model);
    this.diodeDirection == 1?$stamp_0(this.diodes[i], this.nodes[i], this.nodes[this.commonPin]):$stamp_0(this.diodes[i], this.nodes[this.commonPin], this.nodes[i]);
  }
}
;
_.stepFinished = function stepFinished_19(){
  this.commonPin > 0 && $wnd.Math.abs(this.pins[this.commonPin].current_0) > $intern_41 && $stop(sim, 'max current exceeded');
}
;
_.baseSegmentCount = 0;
_.commonPin = 0;
_.diodeDirection = 0;
_.extraSegment = 0;
_.pinCount = 0;
_.segmentCount = 0;
var Lcom_lushprojects_circuitjs1_client_SevenSegElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SevenSegElm', 91);
function $addChildElms(this$static, list){
  var ce, ce$iterator, childList, cn, cnl, i, nodeCount;
  for (ce$iterator = new ArrayList$1(list.arrayList); ce$iterator.i < ce$iterator.this$01.array.length;) {
    ce = castTo($next_0(ce$iterator), 4);
    childList = ce.getChildElmList();
    if (childList) {
      $addChildElms(this$static, childList);
      continue;
    }
    $add_2(this$static.elmList, ce);
    nodeCount = ce.getPostCount() + ce.getInternalNodeCount();
    for (i = 0; i != nodeCount; i++) {
      cn = ce.nodes[i];
      cnl = new CircuitNodeLink;
      cnl.num = i;
      cnl.elm = ce;
      $addElement(cn.links_0, cnl);
      cn.internal = false;
      cn.index_0 == 0 && ce.setNodeVoltage(i, 0);
    }
  }
}

function $analyzeCircuit(this$static){
  this$static.app.stopMessage = null;
  this$static.elmList = this$static.app.elmList;
  if (this$static.elmList.arrayList.array.length == 0) {
    new Vector;
    new Vector;
    return;
  }
  $detectBusWidths(this$static, this$static.elmList);
}

function $applySolvedRightSide(this$static, m){
  var j, res, vs;
  for (j = 0; j != m.size_0; j++) {
    res = m.rightSide[j];
    if (isNaN(res)) {
      this$static.converged = false;
      break;
    }
    j < m.nodeCount && (m.nodeVoltages[j] = res);
  }
  for (j = 0; j != m.voltageSourceList.arrayList.array.length; j++) {
    vs = castTo($get_2(m.voltageSourceList, j), 37);
    res = m.rightSide[vs.row - 1];
    isNaN(res) || vs.elm.setCurrent(vs, res);
  }
  $setNodeVoltages(m, m.nodeVoltages);
}

function $calcWireCurrents(this$static){
  var ce, cur, i, j, p, ws;
  for (i = 0; i != this$static.wireInfoList.arrayList.array.length; i++) {
    ws = castTo($get_2(this$static.wireInfoList, i), 53);
    cur = 0;
    if (ws.post_0 == 0) {
      p = ws.wire.getPost(ws.bit);
      for (j = 0; j != ws.neighbors.arrayList.array.length; j++) {
        ce = castTo($get_2(ws.neighbors, j), 4);
        cur += ce.getCurrentIntoNode($getNodeAtPoint(ce, p));
      }
    }
     else {
      if (ws.endpoint1 != null && $startsWith(ws.endpoint1, 'label:')) {
        if (ws.labelNeighbors)
          for (j = 0; j != ws.labelNeighbors.arrayList.array.length; j++)
            cur += castTo($get_2(ws.labelNeighbors, j), 53).current_0;
      }
       else {
        p = ws.wire.getConnectedPost_0(ws.bit);
        for (j = 0; j != ws.neighbors.arrayList.array.length; j++) {
          ce = castTo($get_2(ws.neighbors, j), 4);
          cur += ce.getCurrentIntoNode($getNodeAtPoint(ce, p));
        }
      }
    }
    ws.post_0 != 0 && (cur = -cur);
    ws.wire.setWireCurrent(ws.bit, cur);
    ws.current_0 = cur;
  }
}

function $calcWireInfo(this$static){
  var bits, ce, cn1, cnl, i, isReady0, isReady1, j, k, labelMap, labelNeighbors, list, moved, neighborBit, neighbors0, neighbors1, notReady, other, peers, pt, ptKey, wire, wk, ws;
  moved = 0;
  this$static.wireInfoResolved = new HashMap;
  labelMap = new HashMap;
  for (i = 0; i != this$static.wireInfoList.arrayList.array.length; i++) {
    ws = castTo($get_2(this$static.wireInfoList, i), 53);
    if (ws.endpoint1 != null && $startsWith(ws.endpoint1, 'label:')) {
      list = castTo($getStringValue(labelMap, ws.endpoint1), 17);
      if (!list) {
        list = new Vector;
        $putStringValue(labelMap, ws.endpoint1, list);
      }
      $add(list.arrayList, ws);
    }
  }
  for (i = 0; i != this$static.wireInfoList.arrayList.array.length; i++) {
    ws = castTo($get_2(this$static.wireInfoList, i), 53);
    wire = ws.wire;
    cn1 = $getNode(wire, ws.bit);
    if (!cn1) {
      ws.neighbors = new Vector;
      ws.labelNeighbors = new Vector;
      $setWireInfoResolved(this$static, wire, ws.bit);
      continue;
    }
    neighbors0 = new Vector;
    neighbors1 = new Vector;
    labelNeighbors = new Vector;
    isReady0 = true;
    isReady1 = !instanceOf(wire, 43);
    for (j = 0; j != cn1.links_0.arrayList.array.length; j++) {
      cnl = castTo($get_2(cn1.links_0, j), 31);
      ce = cnl.elm;
      if (ce == wire)
        continue;
      if (!$contains_0(this$static.wireInfoElmSet, ce))
        continue;
      if (cnl.num >= ce.getPostCount())
        continue;
      pt = ce.getPost(cnl.num);
      if (!pt)
        continue;
      ptKey = pt.x_0 + ',' + pt.y_0 + ',' + pt.z_0;
      neighborBit = cnl.num % ce.getBusWidth();
      notReady = ce.isRemovableWire() && (bits = castTo($get(this$static.wireInfoResolved, ce), 109) , !(!!bits && $contains_0(bits, valueOf(neighborBit))));
      if (ws.endpoint0 != null && $equals_0(ws.endpoint0, ptKey)) {
        $add(neighbors0.arrayList, ce);
        notReady && (isReady0 = false);
      }
       else if (ws.endpoint1 != null && !$startsWith(ws.endpoint1, 'label:') && $equals_0(ws.endpoint1, ptKey)) {
        $add(neighbors1.arrayList, ce);
        notReady && (isReady1 = false);
      }
    }
    if (ws.endpoint1 != null && $startsWith(ws.endpoint1, 'label:')) {
      peers = castTo($getStringValue(labelMap, ws.endpoint1), 17);
      if (peers) {
        for (j = 0; j != peers.arrayList.array.length; j++) {
          other = (checkArrayElementIndex(j, peers.arrayList.array.length) , castTo($get_0(peers.arrayList, j), 53));
          if (other == ws)
            continue;
          notReady = !$isWireInfoResolved(this$static, other.wire, other.bit);
          $add(labelNeighbors.arrayList, other);
          notReady && (isReady1 = false);
        }
      }
    }
    if (isReady0) {
      ws.neighbors = neighbors0;
      ws.post_0 = 0;
      $setWireInfoResolved(this$static, wire, ws.bit);
      moved = 0;
    }
     else if (isReady1 && (ws.endpoint1 != null || !instanceOf(wire, 43))) {
      ws.neighbors = neighbors1;
      ws.labelNeighbors = labelNeighbors;
      ws.post_0 = 1;
      $setWireInfoResolved(this$static, wire, ws.bit);
      moved = 0;
    }
     else {
      $add_2(this$static.wireInfoList, castTo($remove_3(this$static.wireInfoList, i--), 53));
      ++moved;
      if (moved > this$static.wireInfoList.arrayList.array.length * 2) {
        console_1('wire loop detected, ' + this$static.wireInfoList.arrayList.array.length + ' wires total, unresolved:');
        for (k = i; k < this$static.wireInfoList.arrayList.array.length; k++) {
          if (k < 0)
            continue;
          wk = castTo($get_2(this$static.wireInfoList, k), 53);
          console_1('  unresolved: ' + $getSimpleName(wk.wire.___clazz) + ' bit=' + wk.bit + ' ep0=' + wk.endpoint0 + ' ep1=' + wk.endpoint1 + ' resolved=' + $get(this$static.wireInfoResolved, wk.wire));
        }
        $stop(this$static, 'wire loop detected');
        return false;
      }
    }
  }
  return true;
}

function $calculateClosures(this$static){
  var ce, ci, ci0, closureCount, closureIndex, cn, cnl, i, j, k, kn, m, n, nodeStr, post1, stack_0, totalNodes;
  totalNodes = this$static.nodeList.arrayList.array.length;
  closureIndex = initUnidimensionalArray(I_classLit, $intern_16, 5, totalNodes, 15, 1);
  for (i = 1; i != totalNodes; i++)
    closureIndex[i] = -1;
  closureCount = 0;
  for (i = 1; i != totalNodes; i++) {
    if (closureIndex[i] >= 0)
      continue;
    stack_0 = new Vector;
    $add_2(stack_0, valueOf(i));
    closureIndex[i] = closureCount;
    while (stack_0.arrayList.array.length != 0) {
      n = castTo($remove_3(stack_0, stack_0.arrayList.array.length - 1), 18).value_0;
      cn = $getCircuitNode(this$static, n);
      for (j = 0; j != cn.links_0.arrayList.array.length; j++) {
        cnl = castTo($get_2(cn.links_0, j), 31);
        ce = cnl.elm;
        post1 = cnl.num;
        for (k = 0; k != ce.getPostCount() + ce.getInternalNodeCount(); k++) {
          if (k == post1)
            continue;
          if (!ce.getMatrixConnection(post1, k))
            continue;
          kn = ce.nodes[k].index_0;
          if (kn == 0)
            continue;
          if (closureIndex[kn] < 0) {
            closureIndex[kn] = closureCount;
            $add_2(stack_0, valueOf(kn));
          }
        }
      }
    }
    ++closureCount;
  }
  closureCount == 0 && (closureCount = 1);
  this$static.matrices = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_CircuitMatrix_2_classLit, $intern_10, 159, closureCount, 0, 1);
  for (i = 0; i != closureCount; i++)
    this$static.matrices[i] = new CircuitMatrix;
  for (i = 1; i != totalNodes; i++) {
    ci0 = closureIndex[i];
    if (ci0 < 0)
      continue;
    cn = $getCircuitNode(this$static, i);
    m = this$static.matrices[ci0];
    ++m.nodeCount;
    cn.row = m.nodeCount;
    cn.matrix = m;
    $add_2(m.nodeList, cn);
  }
  ground.row = 0;
  ground.matrix = null;
  for (ci = 0; ci != closureCount; ci++) {
    nodeStr = '';
    for (i = 1; i != totalNodes; i++) {
      if (closureIndex[i] == ci) {
        nodeStr.length > 0 && (nodeStr += ', ');
        nodeStr += i;
      }
    }
  }
}

function $calculateWireClosureForList(this$static, list){
  var bw, ce, cn, cn2, entry, entry$iterator, i, j, nm, p0, p1;
  nm = new HashMap;
  this$static.wireInfoList = new Vector;
  this$static.wireInfoElmSet = new HashSet_0(list);
  for (i = 0; i != list.arrayList.array.length; i++) {
    ce = (checkArrayElementIndex(i, list.arrayList.array.length) , castTo($get_0(list.arrayList, i), 4));
    if (!ce.isRemovableWire())
      continue;
    ce.getWireSegments(this$static.wireInfoList);
    bw = ce.getBusWidth();
    for (j = 0; j < bw; j++) {
      p0 = ce.getPost(j);
      cn = castTo(getEntryValueOrNull($getEntry(nm.hashCodeMap, p0)), 52);
      p1 = ce.getConnectedPost_0(j);
      if (!p1) {
        if (!cn) {
          cn = new SimulationManager$NodeMapEntry;
          $put_0(nm.hashCodeMap, p0, cn);
        }
        continue;
      }
      cn2 = castTo(getEntryValueOrNull($getEntry(nm.hashCodeMap, p1)), 52);
      if (!!cn && !!cn2) {
        for (entry$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(nm)).this$01); entry$iterator.hasNext;) {
          entry = $next(entry$iterator);
          maskUndefined(entry.getValue()) === maskUndefined(cn2) && entry.setValue(cn);
        }
      }
       else if (cn) {
        $put_0(nm.hashCodeMap, p1, cn);
      }
       else if (cn2) {
        $put_0(nm.hashCodeMap, p0, cn2);
      }
       else {
        cn = new SimulationManager$NodeMapEntry;
        $put_0(nm.hashCodeMap, p0, cn);
        $put_0(nm.hashCodeMap, p1, cn);
      }
    }
  }
  this$static.nodeMap = nm;
}

function $connectUnconnectedNodes(this$static){
  var i, n;
  for (i = 0; i != this$static.unconnectedNodes.arrayList.array.length; i++) {
    n = castTo($get_2(this$static.unconnectedNodes, i), 18).value_0;
    $stampResistor(ground, castTo($get_2(this$static.nodeList, n), 27), $intern_31);
  }
}

function $detectBusWidths(this$static, list){
  var bs, bw, ce, changed, existing, i, i0, i1, j, key, labelWidthMap, ln, lw, p, propagated, pt, w, w1, w2, widthMap, wire;
  this$static.busMismatchList = new Vector;
  widthMap = new HashMap;
  for (i0 = 0; i0 < list.arrayList.array.length; i0++) {
    ce = (checkArrayElementIndex(i0, list.arrayList.array.length) , castTo($get_0(list.arrayList, i0), 4));
    if (ce.isRemovableWire())
      continue;
    for (j = 0; j < ce.getPostCount(); j++) {
      w = ce.getPostWidth(j);
      if (w > 1) {
        pt = ce.getPost(j);
        key = new Point_0(pt.x_0, pt.y_0);
        existing = castTo(getEntryValueOrNull($getEntry(widthMap.hashCodeMap, key)), 18);
        !!existing && existing.value_0 != w && $add_2(this$static.busMismatchList, key);
        (!existing || w > existing.value_0) && $put(widthMap, key, valueOf(w));
      }
    }
  }
  labelWidthMap = new HashMap;
  changed = true;
  while (changed) {
    changed = false;
    for (i1 = 0; i1 < list.arrayList.array.length; i1++) {
      ce = (checkArrayElementIndex(i1, list.arrayList.array.length) , castTo($get_0(list.arrayList, i1), 4));
      if (instanceOf(ce, 146)) {
        wire = castTo(ce, 146);
        w1 = castTo($get(widthMap, wire.point1), 18);
        w2 = castTo($get(widthMap, wire.point2), 18);
        w = 1;
        !!w1 && (w = w1.value_0);
        !!w2 && w2.value_0 > w && (w = w2.value_0);
        if (w != wire.busWidth) {
          wire.busWidth = w;
          wire.currents_0 = w > 1?initUnidimensionalArray(D_classLit, $intern_11, 5, w, 15, 1):null;
          $allocNodes(wire);
          changed = true;
        }
        if (w > 1) {
          if (!w1 || w1.value_0 < w) {
            $put(widthMap, wire.point1, valueOf(w));
            changed = true;
          }
          if (!w2 || w2.value_0 < w) {
            $put(widthMap, wire.point2, valueOf(w));
            changed = true;
          }
        }
      }
       else if (instanceOf(ce, 79)) {
        ln = castTo(ce, 79);
        w = castTo($get(widthMap, ln.point1), 18);
        lw = castTo($getStringValue(labelWidthMap, ln.text_0), 18);
        bw = 1;
        !!w && (bw = w.value_0);
        !!lw && lw.value_0 > bw && (bw = lw.value_0);
        if (bw != ln.busWidth) {
          ln.busWidth = bw;
          ln.currents_0 = bw > 1?initUnidimensionalArray(D_classLit, $intern_11, 5, bw, 15, 1):null;
          $allocNodes(ln);
          changed = true;
        }
        if (bw > 1) {
          if (!w || w.value_0 < bw) {
            $put(widthMap, ln.point1, valueOf(bw));
            changed = true;
          }
          if (!lw || lw.value_0 < bw) {
            $putStringValue(labelWidthMap, ln.text_0, valueOf(bw));
            changed = true;
          }
        }
      }
       else if (instanceOf(ce, 147)) {
        bs = castTo(ce, 147);
        p = new Point_0(bs.pins[0].post_0.x_0, bs.pins[0].post_0.y_0);
        bw = bs.bits;
        w = castTo(getEntryValueOrNull($getEntry(widthMap.hashCodeMap, p)), 18);
        !!w && w.value_0 != bw && $add_2(this$static.busMismatchList, p);
        if (!w || w.value_0 < bw) {
          $put(widthMap, p, valueOf(bw));
          changed = true;
        }
      }
    }
  }
  for (i = 0; i < list.arrayList.array.length; i++) {
    ce = (checkArrayElementIndex(i, list.arrayList.array.length) , castTo($get_0(list.arrayList, i), 4));
    if (ce.isRemovableWire())
      continue;
    for (j = 0; j < ce.getPostCount(); j++) {
      w = ce.getPostWidth(j);
      if (w > 1) {
        pt = ce.getPost(j);
        key = new Point_0(pt.x_0, pt.y_0);
        propagated = castTo(getEntryValueOrNull($getEntry(widthMap.hashCodeMap, key)), 18);
        !!propagated && propagated.value_0 != w && $add_2(this$static.busMismatchList, key);
      }
    }
  }
}

function $findUnconnectedNodes(this$static){
  var ce, closure, cn, cnl, found, hasGround, i, j, k, kn, n, post1, qHead, queue, s, scanFrom, totalNodes;
  totalNodes = this$static.nodeList.arrayList.array.length;
  closure = initUnidimensionalArray(Z_classLit, $intern_22, 5, totalNodes, 16, 1);
  this$static.unconnectedNodes = new Vector;
  this$static.nodesWithGroundConnection = new Vector;
  closure[0] = true;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    hasGround = false;
    for (j = 0; j < ce.getPostCount(); j++) {
      if (ce.hasGroundConnection(j)) {
        hasGround = true;
        closure[ce.nodes[j].index_0] = true;
      }
    }
    hasGround && $add_2(this$static.nodesWithGroundConnection, ce);
  }
  queue = new Vector;
  for (i = 0; i < totalNodes; i++)
    closure[i] && $add_2(queue, valueOf(i));
  qHead = 0;
  scanFrom = 1;
  for (;;) {
    if (qHead < queue.arrayList.array.length) {
      n = castTo($get_2(queue, qHead++), 18).value_0;
      cn = $getCircuitNode(this$static, n);
      for (j = 0; j != cn.links_0.arrayList.array.length; j++) {
        cnl = castTo($get_2(cn.links_0, j), 31);
        ce = cnl.elm;
        post1 = cnl.num;
        for (k = 0; k != ce.getPostCount(); k++) {
          if (k == post1)
            continue;
          kn = ce.nodes[k].index_0;
          if (!closure[kn] && ce.getConnection(post1, k)) {
            closure[kn] = true;
            $add_2(queue, valueOf(kn));
          }
        }
      }
    }
     else {
      found = false;
      for (; scanFrom < totalNodes; scanFrom++) {
        if (!closure[scanFrom] && !$getCircuitNode(this$static, scanFrom).internal) {
          $add_2(this$static.unconnectedNodes, valueOf(scanFrom));
          closure[scanFrom] = true;
          $add_2(queue, valueOf(scanFrom++));
          found = true;
          break;
        }
      }
      if (!found)
        break;
    }
  }
  if (this$static.unconnectedNodes.arrayList.array.length != 0) {
    s = 'unconnected nodes:';
    for (i = 0; i != this$static.unconnectedNodes.arrayList.array.length; i++)
      s += ' ' + $get_2(this$static.unconnectedNodes, i);
    console.log(s);
  }
}

function $getCircuitNode(this$static, n){
  if (n >= this$static.nodeList.arrayList.array.length)
    return null;
  return castTo($get_2(this$static.nodeList, n), 27);
}

function $getElm(this$static, n){
  if (n >= this$static.elmList.arrayList.array.length)
    return null;
  return castTo($get_2(this$static.elmList, n), 4);
}

function $isWireInfoResolved(this$static, ce, bit){
  var bits;
  bits = castTo($get(this$static.wireInfoResolved, ce), 109);
  return !!bits && $contains_0(bits, valueOf(bit));
}

function $makeNodeList(this$static){
  var ce, cln, cn, cnl, i, inodes, ivs, j, posts, pt, vscount;
  vscount = 0;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++)
    $getElm(this$static, i).preStamp();
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    inodes = ce.getInternalNodeCount();
    ivs = ce.getVoltageSourceCount();
    posts = ce.getPostCount();
    for (j = 0; j != posts; j++) {
      pt = ce.getPost(j);
      cln = castTo($get(this$static.nodeMap, pt), 52);
      if (!cln || !cln.node) {
        cn = new CircuitNode;
        cn.index_0 = this$static.nodeList.arrayList.array.length;
        cnl = new CircuitNodeLink;
        cnl.num = j;
        cnl.elm = ce;
        $addElement(cn.links_0, cnl);
        ce.setNode(j, cn);
        cln?(cln.node = cn):$put(this$static.nodeMap, pt, new SimulationManager$NodeMapEntry_0(cn));
        $addElement(this$static.nodeList, cn);
      }
       else {
        cn = cln.node;
        cnl = new CircuitNodeLink;
        cnl.num = j;
        cnl.elm = ce;
        $addElement(cn.links_0, cnl);
        ce.setNode(j, cn);
        cn == ground && ce.setNodeVoltage(j, 0);
      }
    }
    for (j = 0; j != inodes; j++) {
      cn = new CircuitNode;
      cn.index_0 = this$static.nodeList.arrayList.array.length;
      cn.internal = true;
      cnl = new CircuitNodeLink;
      cnl.num = j + posts;
      cnl.elm = ce;
      $addElement(cn.links_0, cnl);
      ce.setNode(cnl.num, cn);
      $addElement(this$static.nodeList, cn);
    }
    vscount += ivs;
  }
  this$static.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, vscount, 0, 1);
}

function $preStampAndStampCircuit(this$static){
  var i;
  for (i = 0; i != 10; i++)
    if ($preStampCircuit(this$static) || this$static.app.stopMessage != null)
      break;
  if (this$static.app.stopMessage != null)
    return;
  if (i == 10) {
    $stop(this$static, 'failed to stamp circuit');
    return;
  }
  $stampCircuit(this$static);
}

function $preStampCircuit(this$static){
  var ce, elm, elm$iterator, gotVoltageSource, i, ivs, j, list, m, mi, vs, vsPerMatrix, vscount;
  this$static.nodeList = new Vector;
  this$static.elmList = this$static.app.elmList;
  labelList = new HashMap;
  firstGround = null;
  $calculateWireClosureForList(this$static, this$static.elmList);
  $setGroundNode(this$static, false);
  $makeNodeList(this$static);
  if (!$calcWireInfo(this$static))
    return false;
  this$static.nodeMap = null;
  this$static.elmList = new Vector_0(this$static.app.elmList);
  for (elm$iterator = new ArrayList$1(this$static.elmList.arrayList); elm$iterator.i < elm$iterator.this$01.array.length;) {
    elm = castTo($next_0(elm$iterator), 4);
    list = elm.getChildElmList();
    !!list && $addChildElms(this$static, list);
  }
  vscount = 0;
  this$static.circuitNonLinear = false;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    ce.nonLinear_0() && (this$static.circuitNonLinear = true);
    ivs = ce.getVoltageSourceCount();
    for (j = 0; j != ivs; j++) {
      vs = new VoltageSource;
      vs.elm = ce;
      this$static.voltageSources[vscount] = vs;
      ce.setVoltageSource(j, vs);
      ++vscount;
    }
  }
  this$static.voltageSourceCount = vscount;
  gotVoltageSource = false;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    if (instanceOf(ce, 20)) {
      if (gotVoltageSource)
      ;
      else 
        gotVoltageSource = true;
    }
  }
  $findUnconnectedNodes(this$static);
  $calculateClosures(this$static);
  if (!$validateCircuit(this$static))
    return false;
  vsPerMatrix = initUnidimensionalArray(I_classLit, $intern_16, 5, this$static.matrices.length, 15, 1);
  for (i = 0; i != this$static.voltageSourceCount; i++) {
    vs = this$static.voltageSources[i];
    !!vs.n1 && vs.n1 != ground && !!vs.n1.matrix?(vs.matrix = vs.n1.matrix):!!vs.n2 && vs.n2 != ground && !!vs.n2.matrix?(vs.matrix = vs.n2.matrix):(vs.matrix = $getNode(vs.elm, vs.elm.getPostCount() - 1).matrix);
    !vs.matrix && console_0('null matrix! ' + vs.elm + ' n1=' + (!vs.n1?'null':vs.n1.index_0 + ' m=' + vs.n1.matrix) + ' n2=' + (!vs.n2?'null':vs.n2.index_0 + ' m=' + vs.n2.matrix) + ' fallback=' + $getNode(vs.elm, vs.elm.getPostCount() - 1).index_0);
  }
  for (i = 0; i != this$static.voltageSourceCount; i++) {
    vs = this$static.voltageSources[i];
    m = vs.matrix;
    mi = 0;
    for (j = 0; j != this$static.matrices.length; j++)
      if (this$static.matrices[j] == m) {
        mi = j;
        break;
      }
    ++vsPerMatrix[mi];
    vs.row = m.nodeCount + vsPerMatrix[mi];
    $add_2(m.voltageSourceList, vs);
  }
  for (i = 0; i != this$static.matrices.length; i++) {
    this$static.matrices[i].size_0 = this$static.matrices[i].nodeCount + vsPerMatrix[i];
  }
  this$static.nodesWithGroundConnection = null;
  this$static.timeStep_0 = this$static.maxTimeStep;
  return true;
}

function $resetTime(this$static){
  this$static.t = this$static.timeStepAccum = 0;
  this$static.timeStepCount = 0;
}

function $runCircuit(this$static, didAnalyze, stepLimit, delayWireCurrents, observer){
  var bounded, completedSteps, debugprint, frameTimeLimit, goodIterations, i, iter, j, keepGoing, lit, m, mi, mi0, mi1, printit, steprate, subiter, subiterCount, timeStepCountAtFrameStart, tm, x_0;
  if (this$static.matrices == null || this$static.elmList.arrayList.array.length == 0) {
    this$static.matrices = null;
    return;
  }
  debugprint = this$static.app.dumpMatrix;
  this$static.app.dumpMatrix = false;
  bounded = stepLimit > 0;
  completedSteps = 0;
  steprate = bounded?0:fromDouble_0(160 * $getIterCount());
  tm = fromDouble_0(Date.now());
  lit = this$static.lastIterTime;
  if (!bounded && compare_0(lit, 0) == 0) {
    this$static.lastIterTime = tm;
    return;
  }
  if (!bounded && gte_0($intern_48, mul_0(steprate, sub_1(tm, this$static.lastIterTime))) && !didAnalyze)
    return;
  timeStepCountAtFrameStart = this$static.timeStepCount;
  goodIterations = bounded && this$static.adjustTimeStep?this$static.boundedGoodIterations:100;
  frameTimeLimit = round_int($intern_48 / this$static.app.minFrameRate);
  for (iter = 1;; iter++) {
    if (goodIterations >= 3 && this$static.timeStep_0 < this$static.maxTimeStep) {
      this$static.timeStep_0 = $wnd.Math.min(this$static.timeStep_0 * 2, this$static.maxTimeStep);
      bounded || console_1('timestep up = ' + this$static.timeStep_0 + ' at ' + this$static.t);
      $stampCircuit(this$static);
      goodIterations = 0;
    }
    for (i = 0; i != this$static.elmArr.length; i++)
      this$static.elmArr[i].startIteration();
    subiterCount = this$static.adjustTimeStep && this$static.timeStep_0 / 2 > this$static.minTimeStep?100:5000;
    for (subiter = 0; subiter != subiterCount; subiter++) {
      this$static.converged = true;
      this$static.subIterations = subiter;
      for (mi0 = 0; mi0 != this$static.matrices.length; mi0++) {
        m = this$static.matrices[mi0];
        for (i = 0; i != m.size_0; i++)
          m.rightSide[i] = m.origRightSide[i];
        if (m.nonLinear) {
          for (i = 0; i != m.size_0; i++)
            for (j = 0; j != m.size_0; j++)
              m.matrix[i][j] = m.origMatrix[i][j];
        }
      }
      for (i = 0; i != this$static.elmArr.length; i++)
        this$static.elmArr[i].doStep();
      if (this$static.app.stopMessage != null)
        return;
      printit = debugprint;
      debugprint = false;
      for (mi1 = 0; mi1 != this$static.matrices.length; mi1++) {
        m = this$static.matrices[mi1];
        if (m.size_0 < 8) {
          for (j = 0; j != m.size_0; j++) {
            for (i = 0; i != m.size_0; i++) {
              x_0 = m.matrix[i][j];
              if (isNaN(x_0) || !isNaN(x_0) && !isFinite(x_0)) {
                $stop(this$static, 'nan/infinite matrix!');
                console.log('matrix ' + mi1 + ' [' + i + '][' + j + '] is ' + x_0);
                return;
              }
            }
          }
        }
        if (printit) {
          console.log('matrix ' + mi1 + ':');
          for (j = 0; j != m.size_0; j++) {
            x_0 = '';
            for (i = 0; i != m.size_0; i++)
              x_0 += m.matrix[j][i] + ',';
            x_0 += '\n';
            console.log(x_0);
          }
        }
        if (m.nonLinear) {
          if (this$static.converged && subiter > 0)
            continue;
          if (!lu_factor(m.matrix, m.size_0, m.permute, m)) {
            $stop(this$static, 'Singular matrix!');
            return;
          }
        }
        lu_solve(m.matrix, m.size_0, m.permute, m.rightSide, m);
        $applySolvedRightSide(this$static, m);
      }
      printit && (console.log('done') , undefined);
      if (!this$static.circuitNonLinear)
        break;
      if (this$static.converged && subiter > 0)
        break;
    }
    if (subiter == subiterCount) {
      goodIterations = 0;
      if (this$static.adjustTimeStep) {
        this$static.timeStep_0 /= 2;
        bounded || console_1('timestep down to ' + this$static.timeStep_0 + ' at ' + this$static.t);
      }
      if (this$static.timeStep_0 < this$static.minTimeStep || !this$static.adjustTimeStep) {
        console.log('convergence failed after ' + subiter + ' iterations');
        $stop(this$static, 'Convergence failed!');
        break;
      }
      for (mi0 = 0; mi0 != this$static.matrices.length; mi0++)
        $setNodeVoltages(this$static.matrices[mi0], this$static.matrices[mi0].lastNodeVoltages);
      $stampCircuit(this$static);
      continue;
    }
    (!bounded || !this$static.adjustTimeStep) && (subiter > 5 || this$static.timeStep_0 < this$static.maxTimeStep) && console_1('converged after ' + subiter + ' iterations, timeStep = ' + this$static.timeStep_0);
    subiter < 3?++goodIterations:(goodIterations = 0);
    this$static.t += this$static.timeStep_0;
    this$static.timeStepAccum += this$static.timeStep_0;
    if (this$static.timeStepAccum >= this$static.maxTimeStep) {
      this$static.timeStepAccum -= this$static.maxTimeStep;
      ++this$static.timeStepCount;
    }
    for (i = 0; i != this$static.elmArr.length; i++) {
      this$static.elmArr[i].stepFinished();
      if (this$static.app.stopMessage != null)
        return;
    }
    delayWireCurrents || $calcWireCurrents(this$static);
    for (mi = 0; mi != this$static.matrices.length; mi++) {
      m = this$static.matrices[mi];
      for (i = 0; i != m.nodeCount; i++)
        m.lastNodeVoltages[i] = m.nodeVoltages[i];
    }
    if (bounded) {
      this$static.adjustTimeStep && (this$static.boundedGoodIterations = goodIterations);
      keepGoing = !observer || $afterStep(observer, this$static.t, this$static.timeStep_0);
      if (++completedSteps >= stepLimit || !keepGoing)
        break;
      continue;
    }
    tm = fromDouble_0(Date.now());
    lit = tm;
    if (gte_0((this$static.timeStepCount - timeStepCountAtFrameStart) * $intern_48, mul_0(steprate, sub_1(tm, this$static.lastIterTime))) || gt(sub_1(tm, null.$_nullField), frameTimeLimit))
      break;
    if (!this$static.app.simRunning)
      break;
  }
  this$static.lastIterTime = lit;
  delayWireCurrents && $calcWireCurrents(this$static);
}

function $setGroundNode(this$static, subcircuit){
  var ce, cln, cn, gotGround, gotRail, i, nme, pt, volt;
  gotGround = false;
  gotRail = false;
  volt = null;
  cn = new CircuitNode;
  cn.index_0 = 0;
  $addElement(this$static.nodeList, cn);
  ground = cn;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    if (instanceOf(ce, 43)) {
      gotGround = true;
      nme = castTo($get(this$static.nodeMap, ce.getPost(0)), 52);
      nme.node = ground;
      break;
    }
    instanceOf(ce, 34) && (gotRail = true);
    !volt && instanceOf(ce, 20) && (volt = ce);
  }
  if (!subcircuit && !gotGround && !!volt && !gotRail) {
    pt = volt.getPost(0);
    cln = castTo($get(this$static.nodeMap, pt), 52);
    cln?(cln.node = ground):$put(this$static.nodeMap, pt, new SimulationManager$NodeMapEntry_0(ground));
  }
}

function $setNodeVoltages(m, nv){
  var cn, cnl, j, k, res;
  for (j = 0; j != m.nodeList.arrayList.array.length; j++) {
    cn = castTo($get_2(m.nodeList, j), 27);
    res = nv[cn.row - 1];
    for (k = 0; k != cn.links_0.arrayList.array.length; k++) {
      cnl = castTo($get_2(cn.links_0, k), 31);
      cnl.elm.setNodeVoltage(cnl.num, res);
    }
  }
}

function $setWireInfoResolved(this$static, ce, bit){
  var bits;
  bits = castTo($get(this$static.wireInfoResolved, ce), 109);
  if (!bits) {
    bits = new HashSet;
    $put(this$static.wireInfoResolved, ce, bits);
  }
  $add_0(bits, valueOf(bit));
}

function $stampCCCS(n1, n2, vs, gain){
  $stampMatrix_0(n1, vs, gain);
  $stampMatrix_0(n2, vs, -gain);
}

function $stampCircuit(this$static){
  var ce, i, j, m, maxMatrixSize, mi, mi0, sz;
  for (i = 0; i != this$static.matrices.length; i++) {
    m = this$static.matrices[i];
    sz = m.size_0;
    m.matrix = initMultidimensionalArray(D_classLit, [$intern_10, $intern_11], [11, 5], 15, [sz, sz], 2);
    m.rightSide = initUnidimensionalArray(D_classLit, $intern_11, 5, sz, 15, 1);
    m.origMatrix = initMultidimensionalArray(D_classLit, [$intern_10, $intern_11], [11, 5], 15, [sz, sz], 2);
    m.origRightSide = initUnidimensionalArray(D_classLit, $intern_11, 5, sz, 15, 1);
    m.permute = initUnidimensionalArray(I_classLit, $intern_16, 5, sz, 15, 1);
    m.nodeVoltages = initUnidimensionalArray(D_classLit, $intern_11, 5, m.nodeCount, 15, 1);
    (m.lastNodeVoltages == null || m.lastNodeVoltages.length != m.nodeCount) && (m.lastNodeVoltages = initUnidimensionalArray(D_classLit, $intern_11, 5, m.nodeCount, 15, 1));
    m.nonLinear = false;
  }
  if (this$static.circuitNonLinear) {
    for (i = 0; i != this$static.matrices.length; i++)
      this$static.matrices[i].nonLinear = true;
  }
  $connectUnconnectedNodes(this$static);
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    ce.setParentList(this$static.elmList);
    ce.stamp();
  }
  if (this$static.matrices == null)
    return;
  maxMatrixSize = 0;
  for (mi0 = 0; mi0 != this$static.matrices.length; mi0++) {
    m = this$static.matrices[mi0];
    sz = m.size_0;
    sz > maxMatrixSize && (maxMatrixSize = sz);
    for (i = 0; i != sz; i++)
      m.origRightSide[i] = m.rightSide[i];
    for (i = 0; i != sz; i++)
      for (j = 0; j != sz; j++)
        m.origMatrix[i][j] = m.matrix[i][j];
  }
  this$static.usingSparse = maxMatrixSize >= 150;
  for (mi = 0; mi != this$static.matrices.length; mi++) {
    m = this$static.matrices[mi];
    if (!m.nonLinear) {
      if (!lu_factor(m.matrix, m.size_0, m.permute, m)) {
        $stop(this$static, 'Singular matrix!');
        return;
      }
    }
  }
  this$static.elmArr = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_CircuitElm_2_classLit, $intern_10, 4, this$static.elmList.arrayList.array.length, 0, 1);
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    this$static.elmArr[i] = castTo($get_2(this$static.elmList, i), 4);
  }
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++)
  ;
}

function $stampConductance(n1, n2, r0){
  $stampMatrix(n1, n1, r0);
  $stampMatrix(n2, n2, r0);
  $stampMatrix(n1, n2, -r0);
  $stampMatrix(n2, n1, -r0);
}

function $stampCurrentSource(n1, n2, i){
  n1.row > 0 && (n1.matrix.rightSide[n1.row - 1] += -i);
  n2.row > 0 && (n2.matrix.rightSide[n2.row - 1] += i);
}

function $stampMatrix(i, j, x_0){
  var m;
  !isNaN(x_0) && !isFinite(x_0) && debugger_0();
  if (i.row > 0 && j.row > 0) {
    i.matrix != j.matrix && console_1('stampMatrix cross-matrix! node ' + i.index_0 + ' (matrix row ' + i.row + ') vs node ' + j.index_0 + ' (matrix row ' + j.row + ')');
    m = i != ground?i.matrix:j.matrix;
    m.matrix[i.row - 1][j.row - 1] += x_0;
  }
}

function $stampMatrix_0(i, j, x_0){
  !isNaN(x_0) && !isFinite(x_0) && debugger_0();
  if (i.row > 0) {
    i.matrix != j.matrix && console_1('stampMatrix cross-matrix! node ' + i.index_0 + ' (row ' + i.row + ') vs vs row ' + j.row);
    j.matrix.matrix[i.row - 1][j.row - 1] += x_0;
  }
}

function $stampMatrix_1(i, j, x_0){
  !isNaN(x_0) && !isFinite(x_0) && debugger_0();
  if (j.row > 0) {
    i.matrix != j.matrix && console_1('stampMatrix cross-matrix! vs row ' + i.row + ' vs node ' + j.index_0 + ' (row ' + j.row + ')');
    i.matrix.matrix[i.row - 1][j.row - 1] += x_0;
  }
}

function $stampMatrix_2(i, j, x_0){
  !isNaN(x_0) && !isFinite(x_0) && debugger_0();
  i.matrix != j.matrix && console_1('stampMatrix cross-matrix! vs row ' + i.row + ' vs vs row ' + j.row);
  i.matrix.matrix[i.row - 1][j.row - 1] += x_0;
}

function $stampResistor(n1, n2, r){
  var a, r0;
  r0 = 1 / r;
  if (isNaN(r0) || !isNaN(r0) && !isFinite(r0)) {
    a = 0;
    a = a / 0 | 0;
  }
  $stampMatrix(n1, n1, r0);
  $stampMatrix(n2, n2, r0);
  $stampMatrix(n1, n2, -r0);
  $stampMatrix(n2, n1, -r0);
}

function $stampRightSide(n, x_0){
  n.row > 0 && (n.matrix.rightSide[n.row - 1] += x_0);
}

function $stampRightSide_0(vs, x_0){
  vs.matrix.rightSide[vs.row - 1] += x_0;
}

function $stampVCCurrentSource(cn1, cn2, vn1, vn2, g){
  $stampMatrix(cn1, vn1, g);
  $stampMatrix(cn2, vn2, g);
  $stampMatrix(cn1, vn2, -g);
  $stampMatrix(cn2, vn1, -g);
}

function $stampVCVS(n1, n2, coef, vs){
  $stampMatrix_1(vs, n1, coef);
  $stampMatrix_1(vs, n2, -coef);
}

function $stampVoltageSource(n1, n2, vs){
  $stampMatrix_1(vs, n1, -1);
  $stampMatrix_1(vs, n2, 1);
  $stampMatrix_0(n1, vs, 1);
  $stampMatrix_0(n2, vs, -1);
}

function $stampVoltageSource_0(n1, n2, vs, v){
  $stampMatrix_1(vs, n1, -1);
  $stampMatrix_1(vs, n2, 1);
  vs.matrix.rightSide[vs.row - 1] += v;
  $stampMatrix_0(n1, vs, 1);
  $stampMatrix_0(n2, vs, -1);
}

function $stampVoltageSource_1(vs){
  $stampVoltageSource_0(vs.n1, vs.n2, vs, 0);
}

function $stepCircuit(this$static, count){
  if (count < 1 || count > $intern_47)
    throw toJs(new IllegalArgumentException_0('Step count must be between 1 and 10000'));
  $runCircuit(this$static, false, count, false, null);
}

function $stepSampled(this$static, count, delayWireCurrents, observer){
  if (count < 1 || count > $intern_47)
    throw toJs(new IllegalArgumentException_0('Step count must be between 1 and 10000'));
  $runCircuit(this$static, false, count, delayWireCurrents, observer);
}

function $stop(this$static, s){
  $setStopElm(this$static.app, LS(s));
  this$static.matrices = null;
  this$static.app.simRunning = false;
}

function $updateVoltageSource(vs, v){
  vs.matrix.rightSide[vs.row - 1] += v;
}

function $validateCircuit(this$static){
  var ce, i;
  for (i = 0; i != this$static.elmList.arrayList.array.length; i++) {
    ce = $getElm(this$static, i);
    if (!ce.validate())
      return false;
  }
  return true;
}

function SimulationManager(app_){
  theSim = this;
  this.app = app_;
}

function console_1(text_0){
  console.log(text_0);
}

function debugger_0(){
  debugger;
}

function invertMatrix(a, n){
  var b, i, inva, ipvt, j;
  ipvt = initUnidimensionalArray(I_classLit, $intern_16, 5, n, 15, 1);
  lu_factor_dense(a, n, ipvt);
  b = initUnidimensionalArray(D_classLit, $intern_11, 5, n, 15, 1);
  inva = initMultidimensionalArray(D_classLit, [$intern_10, $intern_11], [11, 5], 15, [n, n], 2);
  for (i = 0; i != n; i++) {
    for (j = 0; j != n; j++)
      b[j] = 0;
    b[i] = 1;
    lu_solve_dense(a, n, ipvt, b);
    for (j = 0; j != n; j++)
      inva[j][i] = b[j];
  }
  for (i = 0; i != n; i++)
    for (j = 0; j != n; j++)
      a[i][j] = inva[i][j];
}

function lu_factor(a, n, ipvt, cm){
  var csc, sm;
  sm = theSim;
  if (!!sm && sm.usingSparse) {
    csc = convert(a, ($clinit_DMatrixSparseCSC() , EPS));
    !cm.sparseLU && (cm.sparseLU = new SparseLU);
    return $setA(cm.sparseLU, csc);
  }
  return lu_factor_dense(a, n, ipvt);
}

function lu_factor_dense(a, n, ipvt){
  var column, i, j, k, largest, largestRow, mult, q, row, row_all_zeros, x_0;
  for (i = 0; i != n; i++) {
    row_all_zeros = true;
    for (j = 0; j != n; j++) {
      if (a[i][j] != 0) {
        row_all_zeros = false;
        break;
      }
    }
    if (row_all_zeros)
      return false;
  }
  column = initUnidimensionalArray(D_classLit, $intern_11, 5, n, 15, 1);
  for (j = 0; j != n; j++) {
    for (i = 0; i != j; i++) {
      row = a[i];
      q = row[j];
      for (k = 0; k != i; k++)
        q -= row[k] * column[k];
      row[j] = column[i] = q;
    }
    largest = 0;
    largestRow = -1;
    for (i = j; i != n; i++) {
      row = a[i];
      q = row[j];
      for (k = 0; k != j; k++)
        q -= row[k] * column[k];
      row[j] = q;
      x_0 = $wnd.Math.abs(q);
      if (x_0 >= largest) {
        largest = x_0;
        largestRow = i;
      }
    }
    if (j != largestRow) {
      if (largestRow == -1) {
        console.log('largestRow == -1');
        return false;
      }
      row = a[largestRow];
      a[largestRow] = a[j];
      a[j] = row;
    }
    ipvt[j] = largestRow;
    if (a[j][j] == 0) {
      console.log("didn't avoid zero");
      return false;
    }
    if (j != n - 1) {
      mult = 1 / a[j][j];
      for (i = j + 1; i != n; i++)
        a[i][j] *= mult;
    }
  }
  return true;
}

function lu_solve(a, n, ipvt, b, cm){
  var sm;
  sm = theSim;
  if (!!sm && sm.usingSparse) {
    $solve(cm.sparseLU, b, b);
    return;
  }
  lu_solve_dense(a, n, ipvt, b);
}

function lu_solve_dense(a, n, ipvt, b){
  var bi, i, j, row, swap, tot;
  for (i = 0; i != n; i++) {
    row = ipvt[i];
    swap = b[row];
    b[row] = b[i];
    b[i] = swap;
    if (swap != 0)
      break;
  }
  bi = i++;
  for (; i < n; i++) {
    row = ipvt[i];
    tot = b[row];
    b[row] = b[i];
    for (j = bi; j < i; j++)
      tot -= a[i][j] * b[j];
    b[i] = tot;
  }
  for (i = n - 1; i >= 0; i--) {
    tot = b[i];
    for (j = i + 1; j != n; j++)
      tot -= a[i][j] * b[j];
    b[i] = tot / a[i][i];
  }
}

function pointKey(p){
  return p.x_0 + ',' + p.y_0 + ',' + p.z_0;
}

defineClass(212, 1, {}, SimulationManager);
_.adjustTimeStep = false;
_.boundedGoodIterations = 100;
_.circuitNonLinear = false;
_.converged = false;
_.lastIterTime = 0;
_.maxTimeStep = 0;
_.minTimeStep = 0;
_.subIterations = 0;
_.t = 0;
_.timeStep_0 = 0;
_.timeStepAccum = 0;
_.timeStepCount = 0;
_.usingSparse = false;
_.voltageSourceCount = 0;
var theSim;
var Lcom_lushprojects_circuitjs1_client_SimulationManager_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SimulationManager', 212);
function SimulationManager$NodeMapEntry(){
  this.node = null;
}

function SimulationManager$NodeMapEntry_0(n){
  this.node = n;
}

defineClass(52, 1, {52:1}, SimulationManager$NodeMapEntry, SimulationManager$NodeMapEntry_0);
var Lcom_lushprojects_circuitjs1_client_SimulationManager$NodeMapEntry_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SimulationManager/NodeMapEntry', 52);
function SimulationManager$WireSegment(w, b, ep0, ep1){
  this.wire = w;
  this.bit = b;
  this.endpoint0 = ep0;
  this.endpoint1 = ep1;
}

defineClass(53, 1, {53:1}, SimulationManager$WireSegment);
_.bit = 0;
_.current_0 = 0;
_.post_0 = 0;
var Lcom_lushprojects_circuitjs1_client_SimulationManager$WireSegment_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SimulationManager/WireSegment', 53);
function SipoShiftElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  var data_0, i;
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.clockstate = false;
  data_0 = initUnidimensionalArray(Z_classLit, $intern_22, 5, this.bits, 16, 1);
  readBits(st, data_0);
  for (i = 0; i < this.bits; i++)
    this.pins[2 + i].value_0 = data_0[i];
}

defineClass(240, 10, $intern_18, SipoShiftElm);
_.defaultBitCount = function defaultBitCount_3(){
  return 8;
}
;
_.dumpXml = function dumpXml_70(doc, elem){
  $dumpXml(this, elem);
}
;
_.execute_0 = function execute_18(){
  var i;
  if (this.pins[1].value_0 != this.clockstate) {
    this.clockstate = this.pins[1].value_0;
    if (this.clockstate && this.bits > 0) {
      for (i = this.bits - 2; i >= 0; i--)
        this.pins[2 + i + 1].value_0 = this.pins[2 + i].value_0;
      this.pins[2].value_0 = this.pins[0].value_0;
    }
  }
}
;
_.getDumpType = function getDumpType_91(){
  return 189;
}
;
_.getPostCount = function getPostCount_65(){
  return 2 + this.bits;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_49(){
  return this.bits;
}
;
_.needsBits = function needsBits_11(){
  return true;
}
;
_.setupPins = function setupPins_31(){
  var i, pin, value_0;
  this.sizeX = this.bits + 1;
  this.sizeY = 3;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 2 + this.bits, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 1, 2, 'D');
  this.pins[1] = new ChipElm$Pin(this, 2, 2, '');
  this.pins[1].clock = true;
  for (i = 0; i < this.bits; i++) {
    value_0 = !!this.pins[2 + i] && this.pins[2 + i].value_0;
    pin = this.pins[2 + i] = new ChipElm$Pin(this, i + 1, 0, 'Q' + i);
    pin.value_0 = value_0;
    pin.output = true;
  }
  $allocNodes(this);
}
;
_.clockstate = false;
var Lcom_lushprojects_circuitjs1_client_SipoShiftElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SipoShiftElm', 240);
function SparkGapElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.onresistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.offresistance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.breakdown = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.holdcurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
}

defineClass(94, 4, {4:1, 7:1, 94:1}, SparkGapElm);
_.calculateCurrent = function calculateCurrent_32(){
  var vd;
  vd = this.volts[0] - this.volts[1];
  this.current_1 = vd / this.resistance;
}
;
_.doStep = function doStep_46(){
  this.resistance = this.state?this.onresistance:this.offresistance;
  $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.dumpXml = function dumpXml_71(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'on', this.onresistance);
  dumpAttr(elem, 'of', this.offresistance);
  dumpAttr(elem, 'br', this.breakdown);
  dumpAttr(elem, 'ho', this.holdcurrent);
}
;
_.getDumpType = function getDumpType_92(){
  return 187;
}
;
_.nonLinear_0 = function nonLinear_25(){
  return true;
}
;
_.reset_0 = function reset_44(){
  $reset(this);
  this.state = false;
}
;
_.setPoints = function setPoints_62(){
  var p1;
  $setPoints(this);
  $calcLeads(this, 24);
  p1 = $interpPoint(this.point1, this.point2, (this.dn - 8) / (2 * this.dn));
  $calcArrow(this.point1, p1, 8, 8);
  p1 = $interpPoint(this.point1, this.point2, (this.dn + 8) / (2 * this.dn));
  $calcArrow(this.point2, p1, 8, 8);
}
;
_.stamp = function stamp_59(){
}
;
_.startIteration = function startIteration_17(){
  var vd;
  $wnd.Math.abs(this.current_1) < this.holdcurrent && (this.state = false);
  vd = this.volts[0] - this.volts[1];
  $wnd.Math.abs(vd) > this.breakdown && (this.state = true);
}
;
_.breakdown = 0;
_.holdcurrent = 0;
_.offresistance = 0;
_.onresistance = 0;
_.resistance = 0;
_.state = false;
var Lcom_lushprojects_circuitjs1_client_SparkGapElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SparkGapElm', 94);
function StopTriggerElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.triggerVoltage = __parseAndValidateDouble($nextToken(st));
  this.type_0 = __parseAndValidateInt($nextToken(st), 10);
  this.delay = __parseAndValidateDouble($nextToken(st));
}

defineClass(51, 4, {4:1, 7:1, 51:1}, StopTriggerElm);
_.dumpXml = function dumpXml_72(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'tv', this.triggerVoltage);
  dumpAttr_0(elem, 'tp', this.type_0);
  dumpAttr(elem, 'dl', this.delay);
}
;
_.getDumpType = function getDumpType_93(){
  return 408;
}
;
_.getPostCount = function getPostCount_66(){
  return 1;
}
;
_.getVoltageDiff = function getVoltageDiff_20(){
  return this.volts[0];
}
;
_.reset_0 = function reset_45(){
  this.triggered = false;
}
;
_.setPoints = function setPoints_63(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 8 / this.dn);
}
;
_.stepFinished = function stepFinished_20(){
  this.stopped = false;
  if (!this.triggered && (this.type_0 == 0 && this.volts[0] >= this.triggerVoltage || this.type_0 == 1 && this.volts[0] <= this.triggerVoltage)) {
    this.triggered = true;
    this.triggerTime = sim.t;
  }
  if (this.triggered && sim.t >= this.triggerTime + this.delay) {
    this.triggered = false;
    this.stopped = true;
    app.simRunning = false;
  }
}
;
_.delay = 0;
_.stopped = false;
_.triggerTime = 0;
_.triggerVoltage = 0;
_.triggered = false;
_.type_0 = 0;
var Lcom_lushprojects_circuitjs1_client_StopTriggerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'StopTriggerElm', 51);
function $hasMoreTokens(this$static){
  if (!this$static.retDelims) {
    while (this$static.pos < this$static.len && $indexOf_0(this$static.delim, fromCodePoint($charAt(this$static.str, this$static.pos))) >= 0)
      ++this$static.pos;
  }
  return this$static.pos < this$static.len;
}

function $nextToken(this$static){
  var start_0;
  if (this$static.pos < this$static.len && $indexOf_0(this$static.delim, fromCodePoint($charAt(this$static.str, this$static.pos))) >= 0) {
    if (this$static.retDelims)
      return $substring_0(this$static.str, this$static.pos, ++this$static.pos);
    while (++this$static.pos < this$static.len && $indexOf_0(this$static.delim, fromCodePoint($charAt(this$static.str, this$static.pos))) >= 0)
    ;
  }
  if (this$static.pos < this$static.len) {
    start_0 = this$static.pos;
    while (++this$static.pos < this$static.len && $indexOf_0(this$static.delim, fromCodePoint($charAt(this$static.str, this$static.pos))) < 0)
    ;
    return $substring_0(this$static.str, start_0, this$static.pos);
  }
  throw toJs(new NoSuchElementException);
}

function StringTokenizer(str){
  StringTokenizer_1.call(this, str, ' \t\n\r\f', false);
}

function StringTokenizer_0(str, delim){
  StringTokenizer_1.call(this, str, delim, false);
}

function StringTokenizer_1(str, delim, returnDelims){
  this.len = str.length;
  this.str = str;
  this.delim = delim;
  this.retDelims = returnDelims;
  this.pos = 0;
}

defineClass(15, 1, {}, StringTokenizer, StringTokenizer_0, StringTokenizer_1);
_.len = 0;
_.pos = 0;
_.retDelims = false;
var Lcom_lushprojects_circuitjs1_client_StringTokenizer_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'StringTokenizer', 15);
function $reset_10(this$static){
  this$static.frequency = this$static.minF;
  this$static.freqTime = 0;
  this$static.dir_0 = 1;
  $setParams(this$static);
}

function $setParams(this$static){
  if (this$static.frequency < this$static.minF || this$static.frequency > this$static.maxF) {
    this$static.frequency = this$static.minF;
    this$static.freqTime = 0;
    this$static.dir_0 = 1;
  }
  if ((this$static.flags & 1) == 0) {
    this$static.fadd = this$static.dir_0 * sim.timeStep_0 * (this$static.maxF - this$static.minF) / this$static.sweepTime;
    this$static.fmul = 1;
  }
   else {
    this$static.fadd = 0;
    this$static.fmul = $wnd.Math.pow(this$static.maxF / this$static.minF, this$static.dir_0 * sim.timeStep_0 / this$static.sweepTime);
  }
  this$static.savedTimeStep = sim.timeStep_0;
}

function SweepElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.dir_0 = 1;
  this.minF = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.maxF = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.maxV = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.sweepTime = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  $reset_10(this);
}

defineClass(93, 4, {4:1, 7:1, 93:1}, SweepElm);
_.doStep = function doStep_47(){
  $updateVoltageSource(this.voltSource_0, this.v);
}
;
_.dumpXml = function dumpXml_73(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'mi', this.minF);
  dumpAttr(elem, 'ma', this.maxF);
  dumpAttr(elem, 'mv', this.maxV);
  dumpAttr(elem, 'sw', this.sweepTime);
}
;
_.getDumpType = function getDumpType_94(){
  return 170;
}
;
_.getPostCount = function getPostCount_67(){
  return 1;
}
;
_.getPower = function getPower_10(){
  return -this.volts[0] * this.current_1;
}
;
_.getVoltageDiff = function getVoltageDiff_21(){
  return this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_50(){
  return 1;
}
;
_.getXmlDumpType = function getXmlDumpType_22(){
  return 'sw';
}
;
_.hasGroundConnection = function hasGroundConnection_19(n1){
  return true;
}
;
_.reset_0 = function reset_46(){
  $reset_10(this);
}
;
_.setPoints = function setPoints_64(){
  $setPoints(this);
  this.lead1 = $interpPoint(this.point1, this.point2, 1 - 17 / this.dn);
}
;
_.stamp = function stamp_60(){
  $stampVoltageSource(ground, this.nodes[0], this.voltSource_0);
}
;
_.startIteration = function startIteration_18(){
  sim.timeStep_0 != this.savedTimeStep && $setParams(this);
  this.v = $wnd.Math.sin(this.freqTime) * this.maxV;
  this.freqTime += this.frequency * 2 * $intern_24 * sim.timeStep_0;
  this.frequency = this.frequency * this.fmul + this.fadd;
  if (this.frequency >= this.maxF && this.dir_0 == 1) {
    if ((this.flags & 2) != 0) {
      this.fadd = -this.fadd;
      this.fmul = 1 / this.fmul;
      this.dir_0 = -1;
    }
     else 
      this.frequency = this.minF;
  }
  if (this.frequency <= this.minF && this.dir_0 == -1) {
    this.fadd = -this.fadd;
    this.fmul = 1 / this.fmul;
    this.dir_0 = 1;
  }
}
;
_.validate = function validate_16(){
  return $validateRailNode(this, 0);
}
;
_.dir_0 = 0;
_.fadd = 0;
_.fmul = 0;
_.freqTime = 0;
_.frequency = 0;
_.maxF = 0;
_.maxV = 0;
_.minF = 0;
_.savedTimeStep = 0;
_.sweepTime = 0;
_.v = 0;
var Lcom_lushprojects_circuitjs1_client_SweepElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'SweepElm', 93);
function $hasCenterOff(this$static){
  return (this$static.flags & 1) != 0 && this$static.throwCount == 2;
}

function Switch2Elm(xa, ya, xb, yb, f, st){
  SwitchElm.call(this, xa, ya, xb, yb, f, st);
  this.link_0 = (new Integer_0($nextToken(st))).value_0;
  this.throwCount = 2;
  try {
    this.throwCount = (new Integer_0($nextToken(st))).value_0;
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(45, 23, {4:1, 7:1, 45:1, 23:1}, Switch2Elm);
_.calculateCurrent = function calculateCurrent_33(){
  this.position == 2 && (this.flags & 1) != 0 && this.throwCount == 2?(this.current_1 = 0):this.resistance > 0 && (this.current_1 = (this.volts[0] - this.volts[this.position + 1]) / this.resistance);
}
;
_.dumpXml = function dumpXml_74(doc, elem){
  $dumpXml_1(this, elem);
  dumpAttr_0(elem, 'li', this.link_0);
  dumpAttr_0(elem, 'th', this.throwCount);
}
;
_.getConnection = function getConnection_37(n1, n2){
  if (this.position == 2 && (this.flags & 1) != 0 && this.throwCount == 2)
    return false;
  return $comparePair(n1, n2, 0, 1 + this.position);
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_30(n){
  if (n == 0)
    return -this.current_1;
  if (n == this.position + 1)
    return this.current_1;
  return 0;
}
;
_.getDumpType = function getDumpType_95(){
  return 83;
}
;
_.getPost = function getPost_23(n){
  return n == 0?this.point1:this.swposts[n - 1];
}
;
_.getPostCount = function getPostCount_68(){
  return 1 + this.throwCount;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_51(){
  if (this.position == 2 && (this.flags & 1) != 0 && this.throwCount == 2)
    return 0;
  return this.resistance > 0?0:1;
}
;
_.isRemovableWire = function isRemovableWire_9(){
  return false;
}
;
_.isWireEquivalent = function isWireEquivalent_11(){
  return this.resistance == 0;
}
;
_.setPoints = function setPoints_65(){
  var hs, i;
  $setPoints_3(this);
  $calcLeads(this, 32);
  this.swposts = $newPointArray(this.throwCount);
  this.swpoles = $newPointArray(2 + this.throwCount);
  for (i = 0; i != this.throwCount; i++) {
    hs = -16 * (i - ((this.throwCount - 1) / 2 | 0));
    this.throwCount == 2 && i == 0 && (hs = 16);
    $interpPoint_2(this.lead1, this.lead2, this.swpoles[i], 1, hs);
    $interpPoint_2(this.point1, this.point2, this.swposts[i], 1, hs);
  }
  this.swpoles[i] = this.lead2;
}
;
_.setVoltageSource = function setVoltageSource_16(n, v){
  this.voltSource_0 = v;
  $setNodes(v, this.nodes[0], this.nodes[this.position + 1]);
}
;
_.stamp = function stamp_61(){
  if (this.position == 2 && (this.flags & 1) != 0 && this.throwCount == 2)
    return;
  this.resistance > 0?$stampResistor(this.nodes[0], this.nodes[this.position + 1], this.resistance):$stampVoltageSource_0(this.nodes[0], this.nodes[this.position + 1], this.voltSource_0, 0);
}
;
_.validate = function validate_17(){
  var fpi;
  if (this.position == 2 && (this.flags & 1) != 0 && this.throwCount == 2)
    return true;
  if (this.resistance > 0)
    return true;
  fpi = new FindPathInfo(2, this, this.nodes[0], sim);
  if ($findPath(fpi, $getNode(this, 1 + this.position))) {
    this.resistance = $intern_28;
    return false;
  }
  return true;
}
;
_.link_0 = 0;
_.throwCount = 0;
var Lcom_lushprojects_circuitjs1_client_Switch2Elm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'Switch2Elm', 45);
function TFlipFlopElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
  this.pins[2].value_0 = !this.pins[1].value_0;
}

defineClass(209, 10, $intern_18, TFlipFlopElm);
_.execute_0 = function execute_19(){
  this.pins[3].value_0 && !this.lastClock && this.pins[0].value_0 && (this.pins[1].value_0 = !this.pins[1].value_0);
  (this.flags & 4) != 0 && this.pins[5].value_0 && (this.pins[1].value_0 = true);
  ((this.flags & 2) != 0 || (this.flags & 4) != 0) && this.pins[4].value_0 && (this.pins[1].value_0 = false);
  this.pins[2].value_0 = !this.pins[1].value_0;
  this.lastClock = this.pins[3].value_0;
}
;
_.getDumpType = function getDumpType_96(){
  return 193;
}
;
_.getPostCount = function getPostCount_69(){
  return 4 + ((this.flags & 2) != 0 || (this.flags & 4) != 0?1:0) + ((this.flags & 4) != 0?1:0);
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_52(){
  return 2;
}
;
_.reset_0 = function reset_47(){
  $reset_0(this);
  this.volts[2] = this.highVoltage;
  this.pins[2].value_0 = true;
}
;
_.setupPins = function setupPins_32(){
  this.sizeX = 2;
  this.sizeY = 3;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 4 + ((this.flags & 2) != 0 || (this.flags & 4) != 0?1:0) + ((this.flags & 4) != 0?1:0), 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'T');
  this.pins[1] = new ChipElm$Pin(this, 0, 3, 'Q');
  this.pins[1].output = this.pins[1].state = true;
  this.pins[2] = new ChipElm$Pin(this, (this.flags & 4) != 0?1:2, 3, 'Q');
  this.pins[2].output = true;
  this.pins[3] = new ChipElm$Pin(this, 1, 2, '');
  this.pins[3].clock = true;
  if ((this.flags & 4) != 0) {
    this.pins[5] = new ChipElm$Pin(this, 2, 2, 'S');
    this.pins[4] = new ChipElm$Pin(this, 2, 3, 'R');
  }
   else {
    ((this.flags & 2) != 0 || (this.flags & 4) != 0) && (this.pins[4] = new ChipElm$Pin(this, 2, 2, 'R'));
  }
}
;
var Lcom_lushprojects_circuitjs1_client_TFlipFlopElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TFlipFlopElm', 209);
function TappedTransformerElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.inductance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.ratio = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.current_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 4, 15, 1);
  this.curcount = initUnidimensionalArray(D_classLit, $intern_11, 5, 4, 15, 1);
  this.current_0[0] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.current_0[1] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  try {
    this.current_0[2] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.couplingCoef = 0.99;
  try {
    this.couplingCoef = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e1) {
    $e1 = toJava($e1);
    if (!instanceOf($e1, 13))
      throw toJs($e1);
  }
  this.voltdiff = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
  this.curSourceValue = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
  this.a = initUnidimensionalArray(D_classLit, $intern_11, 5, 9, 15, 1);
}

defineClass(121, 4, {4:1, 7:1, 121:1}, TappedTransformerElm);
_.calculateCurrent = function calculateCurrent_34(){
  var i, j;
  this.voltdiff[0] = this.volts[0] - this.volts[1];
  this.voltdiff[1] = this.volts[2] - this.volts[3];
  this.voltdiff[2] = this.volts[3] - this.volts[4];
  for (i = 0; i != 3; i++) {
    this.current_0[i] = this.curSourceValue[i];
    for (j = 0; j != 3; j++)
      this.current_0[i] += this.a[i * 3 + j] * this.voltdiff[j];
  }
  this.current_0[3] = this.current_0[1] - this.current_0[2];
}
;
_.doStep = function doStep_48(){
  $stampCurrentSource(this.nodes[0], this.nodes[1], this.curSourceValue[0]);
  $stampCurrentSource(this.nodes[2], this.nodes[3], this.curSourceValue[1]);
  $stampCurrentSource(this.nodes[3], this.nodes[4], this.curSourceValue[2]);
}
;
_.dumpXml = function dumpXml_75(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'in', this.inductance);
  dumpAttr(elem, 'ra', this.ratio);
  dumpAttr(elem, 'co', this.couplingCoef);
}
;
_.getConnection = function getConnection_38(n1, n2){
  if (n1 == 0 && n2 == 1 || n1 == 1 && n2 == 0)
    return true;
  if (n1 == 2 && n2 == 3 || n1 == 3 && n2 == 2)
    return true;
  if (n1 == 3 && n2 == 4 || n1 == 4 && n2 == 3)
    return true;
  if (n1 == 2 && n2 == 4 || n1 == 4 && n2 == 2)
    return true;
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_31(n){
  if (n == 0)
    return -this.current_0[0];
  if (n == 1)
    return this.current_0[0];
  if (n == 2)
    return -this.current_0[1];
  if (n == 3)
    return this.current_0[3];
  return this.current_0[2];
}
;
_.getDumpType = function getDumpType_97(){
  return 169;
}
;
_.getMatrixConnection = function getMatrixConnection_13(n1, n2){
  return true;
}
;
_.getPost = function getPost_24(n){
  return this.ptEnds[n];
}
;
_.getPostCount = function getPostCount_70(){
  return 5;
}
;
_.getXmlDumpType = function getXmlDumpType_23(){
  return 'tt';
}
;
_.reset_0 = function reset_48(){
  this.current_0[0] = this.current_0[1] = this.current_0[2] = this.current_0[3] = this.volts[0] = this.volts[1] = this.volts[2] = this.volts[3] = this.volts[4] = this.curcount[0] = this.curcount[1] = this.curcount[2] = 0;
  this.curSourceValue[0] = this.curSourceValue[1] = this.curSourceValue[2] = 0;
}
;
_.setPoints = function setPoints_66(){
  var b, cd, ce, hs, i;
  $setPoints(this);
  this.flip = (this.flags & 1) != 0?-1:1;
  hs = 32 * this.flip;
  this.ptEnds = $newPointArray(5);
  this.ptCoil = $newPointArray(5);
  this.ptCore = $newPointArray(4);
  this.ptEnds[0] = this.point1;
  this.ptEnds[2] = this.point2;
  $interpPoint_2(this.point1, this.point2, this.ptEnds[1], 0, -hs * 2);
  $interpPoint_2(this.point1, this.point2, this.ptEnds[3], 1, -hs);
  $interpPoint_2(this.point1, this.point2, this.ptEnds[4], 1, -hs * 2);
  ce = 0.5 - 12 / this.dn;
  cd = 0.5 - 2 / this.dn;
  $interpPoint_1(this.ptEnds[0], this.ptEnds[2], this.ptCoil[0], ce);
  $interpPoint_2(this.ptEnds[0], this.ptEnds[2], this.ptCoil[1], ce, -hs * 2);
  $interpPoint_1(this.ptEnds[0], this.ptEnds[2], this.ptCoil[2], 1 - ce);
  $interpPoint_2(this.ptEnds[0], this.ptEnds[2], this.ptCoil[3], 1 - ce, -hs);
  $interpPoint_2(this.ptEnds[0], this.ptEnds[2], this.ptCoil[4], 1 - ce, -hs * 2);
  for (i = 0; i != 2; i++) {
    b = -hs * i * 2;
    $interpPoint_2(this.ptEnds[0], this.ptEnds[2], this.ptCore[i], cd, b);
    $interpPoint_2(this.ptEnds[0], this.ptEnds[2], this.ptCore[i + 2], 1 - cd, b);
  }
}
;
_.stamp = function stamp_62(){
  var det, i, l1, l2, m1, m2;
  l1 = this.inductance;
  l2 = this.inductance * this.ratio * this.ratio / 4;
  m1 = this.couplingCoef * $wnd.Math.sqrt(l1 * l2);
  m2 = this.couplingCoef * l2;
  this.a[0] = l2 + m2;
  this.a[1] = this.a[2] = this.a[3] = this.a[6] = -m1;
  this.a[4] = this.a[8] = (l1 * l2 - m1 * m1) / (l2 - m2);
  this.a[5] = this.a[7] = (m1 * m1 - l1 * m2) / (l2 - m2);
  det = l1 * (l2 + m2) - 2 * m1 * m1;
  for (i = 0; i != 9; i++)
    this.a[i] *= ((this.flags & 2) == 0?sim.timeStep_0 / 2:sim.timeStep_0) / det;
  $stampConductance(this.nodes[0], this.nodes[1], this.a[0]);
  $stampVCCurrentSource(this.nodes[0], this.nodes[1], this.nodes[2], this.nodes[3], this.a[1]);
  $stampVCCurrentSource(this.nodes[0], this.nodes[1], this.nodes[3], this.nodes[4], this.a[2]);
  $stampVCCurrentSource(this.nodes[2], this.nodes[3], this.nodes[0], this.nodes[1], this.a[3]);
  $stampConductance(this.nodes[2], this.nodes[3], this.a[4]);
  $stampVCCurrentSource(this.nodes[2], this.nodes[3], this.nodes[3], this.nodes[4], this.a[5]);
  $stampVCCurrentSource(this.nodes[3], this.nodes[4], this.nodes[0], this.nodes[1], this.a[6]);
  $stampVCCurrentSource(this.nodes[3], this.nodes[4], this.nodes[2], this.nodes[3], this.a[7]);
  $stampConductance(this.nodes[3], this.nodes[4], this.a[8]);
  for (i = 0; i != 5; i++)
  ;
}
;
_.startIteration = function startIteration_19(){
  var i, j;
  this.voltdiff[0] = this.volts[0] - this.volts[1];
  this.voltdiff[1] = this.volts[2] - this.volts[3];
  this.voltdiff[2] = this.volts[3] - this.volts[4];
  for (i = 0; i != 3; i++) {
    this.curSourceValue[i] = this.current_0[i];
    if ((this.flags & 2) == 0)
      for (j = 0; j != 3; j++)
        this.curSourceValue[i] += this.a[i * 3 + j] * this.voltdiff[j];
  }
}
;
_.couplingCoef = 0;
_.flip = 0;
_.inductance = 0;
_.ratio = 0;
var Lcom_lushprojects_circuitjs1_client_TappedTransformerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TappedTransformerElm', 121);
function TestPointElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 1);
  this.zerocount = 0;
  this.rmsV = 0;
  this.maxV = 0;
  this.minV = 0;
  this.frequency = 0;
  this.period = 0;
  this.binaryLevel = 0;
  this.pulseWidth = 0;
  this.dutyCycle = 0;
  this.selectedValue = 0;
  this.increasingV = true;
  this.decreasingV = true;
  this.meter = (new Integer_0($nextToken(st))).value_0;
  (this.flags & 1) != 0?(this.label_0 = unescape_0($nextToken(st))):(this.label_0 = 'TP');
}

defineClass(84, 4, {4:1, 7:1, 84:1}, TestPointElm);
_.dumpXml = function dumpXml_76(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'me', this.meter);
  $equals_0(this.label_0, 'TP') || dumpAttr_1(elem, 'lb', this.label_0);
}
;
_.getDumpType = function getDumpType_98(){
  return 368;
}
;
_.getPostCount = function getPostCount_71(){
  return 1;
}
;
_.getScopeValue = function getScopeValue_5(x_0){
  return this.selectedValue;
}
;
_.getVoltageDiff = function getVoltageDiff_22(){
  return this.volts[0];
}
;
_.setPoints = function setPoints_67(){
  $setPoints(this);
  this.lead1 = new Point;
}
;
_.stepFinished = function stepFinished_21(){
  if (sim.timeStepCount == this.lastStepCount)
    return;
  this.lastStepCount = sim.timeStepCount;
  ++this.count;
  this.total += this.volts[0] * this.volts[0];
  this.volts[0] < 2.5?(this.binaryLevel = 0):(this.binaryLevel = 1);
  if (this.volts[0] > this.maxV && this.increasingV) {
    this.maxV = this.volts[0];
    this.increasingV = true;
    this.decreasingV = false;
  }
  if (this.volts[0] < this.maxV && this.increasingV) {
    this.lastMaxV = this.maxV;
    this.periodLength = sub_1(fromDouble_0(Date.now()), this.periodStart);
    this.periodStart = fromDouble_0(Date.now());
    this.period = toDouble_0(this.periodLength);
    this.pulseWidth = toDouble_0(sub_1(fromDouble_0(Date.now()), this.pulseStart));
    this.dutyCycle = this.pulseWidth / toDouble_0(this.periodLength);
    this.minV = this.volts[0];
    this.increasingV = false;
    this.decreasingV = true;
    this.total = this.total / this.count;
    this.rmsV = $wnd.Math.sqrt(this.total);
    isNaN(this.rmsV) && (this.rmsV = 0);
    this.count = 0;
    this.total = 0;
  }
  if (this.volts[0] < this.minV && this.decreasingV) {
    this.minV = this.volts[0];
    this.increasingV = false;
    this.decreasingV = true;
  }
  if (this.volts[0] > this.minV && this.decreasingV) {
    this.lastMinV = this.minV;
    this.pulseStart = fromDouble_0(Date.now());
    this.maxV = this.volts[0];
    this.increasingV = true;
    this.decreasingV = false;
    this.total = this.total / this.count;
    this.rmsV = $wnd.Math.sqrt(this.total);
    isNaN(this.rmsV) && (this.rmsV = 0);
    this.count = 0;
    this.total = 0;
  }
  if (this.volts[0] == 0) {
    ++this.zerocount;
    if (this.zerocount > 5) {
      this.total = 0;
      this.rmsV = 0;
      this.maxV = 0;
      this.minV = 0;
    }
  }
   else {
    this.zerocount = 0;
  }
  switch (this.meter) {
    case 0:
      this.selectedValue = this.volts[0];
      break;
    case 1:
      this.selectedValue = this.rmsV;
      break;
    case 2:
      this.selectedValue = this.lastMaxV;
      break;
    case 3:
      this.selectedValue = this.lastMinV;
      break;
    case 4:
      this.selectedValue = this.lastMaxV - this.lastMinV;
      break;
    case 5:
      this.selectedValue = this.binaryLevel;
      break;
    case 6:
      this.selectedValue = this.frequency;
      break;
    case 7:
      this.selectedValue = this.period;
      break;
    case 8:
      this.selectedValue = this.pulseWidth;
      break;
    case 9:
      this.selectedValue = this.dutyCycle;
  }
}
;
_.binaryLevel = 0;
_.count = 0;
_.decreasingV = false;
_.dutyCycle = 0;
_.frequency = 0;
_.increasingV = false;
_.lastMaxV = 0;
_.lastMinV = 0;
_.lastStepCount = 0;
_.maxV = 0;
_.meter = 0;
_.minV = 0;
_.period = 0;
_.periodLength = 0;
_.periodStart = 0;
_.pulseStart = 0;
_.pulseWidth = 0;
_.rmsV = 0;
_.selectedValue = 0;
_.total = 0;
_.zerocount = 0;
var Lcom_lushprojects_circuitjs1_client_TestPointElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TestPointElm', 84);
function $calcResistance_0(this$static, tempr){
  return toDouble_0(fromDouble_0($wnd.Math.round(this$static.r25 * $wnd.Math.exp(this$static.b25100 * (1 / (tempr + this$static.t0) - 1 / this$static.t25)))));
}

function $setPoints_16(this$static){
  $setPoints(this$static);
  $calcLeads(this$static, 32);
  this$static.temperature = toDouble_0(fromDouble_0($wnd.Math.round(this$static.position * (this$static.maxTempr - this$static.minTempr) + this$static.minTempr)));
  this$static.resistance = $calcResistance_0(this$static, this$static.temperature);
  new Point;
  new Point;
}

function ThermistorNTCElm(xa, ya, xb, yb, f, st){
  var kelvin1, kelvin2;
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.t0 = 273.15;
  this.t25 = this.t0 + 25;
  this.r25 = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.r50 = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.minTempr = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.maxTempr = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.position = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.rneg40 = $calcResistance_0(this, this.minTempr);
  this.b25100 = (kelvin1 = this.t0 + 25 , kelvin2 = this.t0 + 50 , ($wnd.Math.log(this.r25) - $wnd.Math.log(this.r50)) / (1 / kelvin1 - 1 / kelvin2));
  this.temperature = toDouble_0(fromDouble_0($wnd.Math.round(this.position * (this.maxTempr - this.minTempr) + this.minTempr)));
  this.resistance = $calcResistance_0(this, this.temperature);
  this.sliderText = unescape_0($nextToken(st));
}

defineClass(90, 4, {4:1, 7:1, 90:1}, ThermistorNTCElm);
_.calculateCurrent = function calculateCurrent_35(){
  this.current_1 = (this.volts[0] - this.volts[1]) / this.resistance;
}
;
_.dumpXml = function dumpXml_77(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'r25', this.r25);
  dumpAttr(elem, 'r50', this.r50);
  dumpAttr(elem, 'mnt', this.minTempr);
  dumpAttr(elem, 'mxt', this.maxTempr);
  dumpAttr(elem, 'ps', this.position);
  dumpAttr_1(elem, 'st', this.sliderText);
}
;
_.execute = function execute_20(){
  $setPoints_16(this);
}
;
_.getDumpType = function getDumpType_99(){
  return 350;
}
;
_.getPostCount = function getPostCount_72(){
  return 2;
}
;
_.setPoints = function setPoints_68(){
  $setPoints_16(this);
}
;
_.stamp = function stamp_63(){
  this.temperature = toDouble_0(fromDouble_0($wnd.Math.round(this.position * (this.maxTempr - this.minTempr) + this.minTempr)));
  this.resistance = $calcResistance_0(this, this.temperature);
  $stampResistor(this.nodes[0], this.nodes[1], this.resistance);
}
;
_.b25100 = 0;
_.maxTempr = 0;
_.minTempr = 0;
_.position = 0;
_.r25 = 0;
_.r50 = 0;
_.resistance = 0;
_.rneg40 = 0;
_.t0 = 0;
_.t25 = 0;
_.temperature = 0;
var Lcom_lushprojects_circuitjs1_client_ThermistorNTCElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ThermistorNTCElm', 90);
function ThreePhaseMotorElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.coilNodes = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [6, 1, 8, 3, 10, 5, 7, 9, 11, 12]);
  this.angle = $intern_26;
  this.speed = 0;
  this.Rs = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.Rr = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.Ls = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.Lr = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.Lm = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.b = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  try {
    this.J = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (instanceOf($e0, 13)) {
      this.J = 1;
    }
     else 
      throw toJs($e0);
  }
  this.voltSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, 2, 0, 1);
  this.coilCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, 5, 15, 1);
}

defineClass(88, 4, {4:1, 7:1, 88:1}, ThreePhaseMotorElm);
_.calculateCurrent = function calculateCurrent_36(){
  var i, j, n1, n2, ni, val, voltdiff;
  if (this.nodeCurrents == null)
    return;
  for (i = 0; i != 13; i++)
    this.nodeCurrents[i] = 0;
  for (i = 0; i != 5; i++) {
    val = this.coilCurSourceValues[i];
    if (this.xformMatrix != null) {
      for (j = 0; j != 5; j++) {
        n1 = this.coilNodes[j * 2];
        n2 = this.coilNodes[j * 2 + 1];
        voltdiff = this.volts[n1] - this.volts[n2];
        val += voltdiff * this.xformMatrix[i][j];
      }
    }
    this.coilCurrents[i] = val;
    ni = this.coilNodes[i];
    this.nodeCurrents[ni] += val;
    this.nodeCurrents[ni + 1] -= val;
  }
}
;
_.doStep = function doStep_49(){
  var i, n1, n2;
  for (i = 0; i != 5; i++) {
    n1 = this.coilNodes[i * 2];
    n2 = this.coilNodes[i * 2 + 1];
    $stampCurrentSource(this.nodes[n1], this.nodes[n2], this.coilCurSourceValues[i]);
  }
  $updateVoltageSource(this.voltSources[0], -this.vs1value);
  $updateVoltageSource(this.voltSources[1], -this.vs2value);
}
;
_.dumpXml = function dumpXml_78(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'rs', this.Rs);
  dumpAttr(elem, 'rr', this.Rr);
  dumpAttr(elem, 'ls', this.Ls);
  dumpAttr(elem, 'lr', this.Lr);
  dumpAttr(elem, 'lm', this.Lm);
  dumpAttr(elem, 'b', this.b);
  dumpAttr(elem, 'j', this.J);
}
;
_.getConnection = function getConnection_39(n1, n2){
  return true;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_32(n){
  if (n % 2 == 1)
    return this.coilCurrents[n / 2 | 0];
  return -this.coilCurrents[n / 2 | 0];
}
;
_.getDumpType = function getDumpType_100(){
  return 427;
}
;
_.getInternalNodeCount = function getInternalNodeCount_13(){
  return 7;
}
;
_.getPost = function getPost_25(n){
  return this.posts[n];
}
;
_.getPostCount = function getPostCount_73(){
  return 6;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_53(){
  return 2;
}
;
_.hasGroundConnection = function hasGroundConnection_20(n1){
  return false;
}
;
_.reset_0 = function reset_49(){
  $reset(this);
  this.speed = 0;
  this.coilCurSourceValues = initUnidimensionalArray(D_classLit, $intern_11, 5, 5, 15, 1);
  this.coilCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, 5, 15, 1);
}
;
_.setPoints = function setPoints_69(){
  var i, q;
  $setPoints(this);
  this.posts = $newPointArray(6);
  this.leads = $newPointArray(6);
  q = $wnd.Math.abs(this.dy) > $wnd.Math.abs(this.dx)?-1:1;
  for (i = 0; i != 3; i++) {
    $interpPoint_2(this.point1, this.point2, this.posts[i * 2], 0, -q * 32 * (i - 1));
    $interpPoint_2(this.point1, this.point2, this.leads[i * 2], 0.45, -q * 32 * (i - 1));
    $interpPoint_2(this.point1, this.point2, this.posts[i * 2 + 1], 1, q * 32 * (i - 1));
    $interpPoint_2(this.point1, this.point2, this.leads[i * 2 + 1], 0.55, q * 32 * (i - 1));
  }
  $interpPoint(this.point1, this.point2, 0.5);
  $allocNodes(this);
}
;
_.setVoltageSource = function setVoltageSource_17(n, v){
  this.voltSources[n] = v;
  n == 0?$setNodes(v, this.nodes[7], ground):$setNodes(v, this.nodes[11], ground);
}
;
_.stamp = function stamp_64(){
  var Lr2, coilInductances, couplingCoefs, i, j, k0, n001, n002, n003, n004, n005, n006, n007, ni1_ind, ni2_ind, nj1_ind, nj2_ind, ts;
  n001 = this.nodes[6];
  n002 = this.nodes[7];
  n003 = this.nodes[8];
  n004 = this.nodes[9];
  n005 = this.nodes[10];
  n006 = this.nodes[11];
  n007 = this.nodes[12];
  $stampResistor(this.nodes[0], n001, this.Rs);
  $stampResistor(this.nodes[2], n003, this.Rs);
  $stampResistor(this.nodes[4], n005, this.Rs);
  $stampResistor(n004, ground, 1.5 * this.Rr);
  $stampResistor(n007, ground, 1.5 * this.Rr);
  Lr2 = this.Lr * 1.5;
  coilInductances = stampJavaTypeInfo(getClassLiteralForArray(D_classLit, 1), $intern_11, 5, 15, [this.Ls, this.Ls, this.Ls, Lr2, Lr2]);
  couplingCoefs = initMultidimensionalArray(D_classLit, [$intern_10, $intern_11], [11, 5], 15, [5, 5], 2);
  this.xformMatrix = initMultidimensionalArray(D_classLit, [$intern_10, $intern_11], [11, 5], 15, [5, 5], 2);
  for (i = 0; i != 5; i++)
    this.xformMatrix[i][i] = coilInductances[i];
  k0 = this.Lm / $wnd.Math.sqrt(this.Ls * Lr2);
  couplingCoefs[0][3] = couplingCoefs[3][0] = k0;
  couplingCoefs[1][3] = couplingCoefs[3][1] = -k0 / 2;
  couplingCoefs[1][4] = couplingCoefs[4][1] = k0 * $wnd.Math.sqrt(3) / 2;
  couplingCoefs[2][3] = couplingCoefs[3][2] = -k0 / 2;
  couplingCoefs[2][4] = couplingCoefs[4][2] = -k0 * $wnd.Math.sqrt(3) / 2;
  for (i = 0; i != 5; i++)
    for (j = 0; j != i; j++)
      this.xformMatrix[i][j] = this.xformMatrix[j][i] = couplingCoefs[i][j] * $wnd.Math.sqrt(coilInductances[i] * coilInductances[j]);
  invertMatrix(this.xformMatrix, 5);
  ts = sim.timeStep_0;
  for (i = 0; i != 5; i++)
    for (j = 0; j != 5; j++) {
      this.xformMatrix[i][j] *= ts;
      ni1_ind = this.coilNodes[i * 2];
      nj1_ind = this.coilNodes[j * 2];
      ni2_ind = this.coilNodes[i * 2 + 1];
      nj2_ind = this.coilNodes[j * 2 + 1];
      i == j?$stampConductance(this.nodes[ni1_ind], this.nodes[ni2_ind], this.xformMatrix[i][i]):$stampVCCurrentSource(this.nodes[ni1_ind], this.nodes[ni2_ind], this.nodes[nj1_ind], this.nodes[nj2_ind], this.xformMatrix[i][j]);
    }
  for (i = 0; i != 10; i++)
  ;
  $stampVoltageSource(n002, ground, this.voltSources[0]);
  $stampVoltageSource(n006, ground, this.voltSources[1]);
  (this.coilCurSourceValues == null || this.coilCurSourceValues.length != 5) && (this.coilCurSourceValues = initUnidimensionalArray(D_classLit, $intern_11, 5, 5, 15, 1));
  (this.coilCurrents == null || this.coilCurrents.length != 5) && (this.coilCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, 5, 15, 1));
  (this.nodeCurrents == null || this.nodeCurrents.length != 13) && (this.nodeCurrents = initUnidimensionalArray(D_classLit, $intern_11, 5, 13, 15, 1));
}
;
_.startIteration = function startIteration_20(){
  var i, torque, val;
  for (i = 0; i != 5; i++) {
    val = this.coilCurrents[i];
    this.coilCurSourceValues[i] = val;
  }
  torque = 2 * $wnd.Math.sqrt(3) / 2 * this.Lm * ((this.coilCurrents[1] - this.coilCurrents[2]) * this.coilCurrents[3] - $wnd.Math.sqrt(3) * this.coilCurrents[0] * this.coilCurrents[4]);
  this.speed += sim.timeStep_0 * (torque - this.b * this.speed) / this.J;
  this.angle = this.angle + this.speed * sim.timeStep_0;
  this.vs1value = -2 * this.speed * (this.Lm * $wnd.Math.sqrt(3) / 2 * (this.coilCurrents[1] - this.coilCurrents[2]) + 1.5 * this.Lr * this.coilCurrents[4]);
  this.vs2value = 2 * this.speed * (1.5 * this.Lm * this.coilCurrents[0] + 1.5 * this.Lr * this.coilCurrents[3]);
}
;
_.J = 0;
_.Lm = 0;
_.Lr = 0;
_.Ls = 0;
_.Rr = 0;
_.Rs = 0;
_.angle = 0;
_.b = 0;
_.speed = 0;
_.vs1value = 0;
_.vs2value = 0;
var Lcom_lushprojects_circuitjs1_client_ThreePhaseMotorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ThreePhaseMotorElm', 88);
function TimerElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(145, 10, {10:1, 4:1, 7:1, 145:1}, TimerElm);
_.calculateCurrent = function calculateCurrent_37(){
  var groundVolts;
  this.pins[3].current_0 = (this.volts[4] - this.volts[3]) / 5000;
  groundVolts = (this.flags & 4) != 0?this.volts[7]:0;
  this.pins[4].current_0 = -(this.volts[4] - groundVolts) / $intern_47 - this.pins[3].current_0;
  this.pins[0].current_0 = this.out?0:-(this.volts[0] - groundVolts) / 10;
  this.pins[5].current_0 = -(this.volts[5] - (this.out?this.volts[3]:groundVolts));
  this.out && (this.pins[3].current_0 -= this.pins[5].current_0);
  if ((this.flags & 4) != 0) {
    this.pins[7].current_0 = (this.volts[4] - groundVolts) / $intern_47;
    this.out || (this.pins[7].current_0 += (this.volts[0] - groundVolts) / 10 + (this.volts[5] - groundVolts));
  }
}
;
_.doStep = function doStep_50(){
  this.out || $stampResistor(this.nodes[0], this.ground, 10);
  $stampResistor(this.out?this.nodes[3]:this.ground, this.nodes[5], 1);
}
;
_.getDefaultFlags = function getDefaultFlags_0(){
  return 6;
}
;
_.getDumpType = function getDumpType_101(){
  return 165;
}
;
_.getMatrixConnection = function getMatrixConnection_14(n1, n2){
  return true;
}
;
_.getPostCount = function getPostCount_74(){
  return (this.flags & 4) != 0?8:(this.flags & 2) != 0 || (this.flags & 4) != 0?7:6;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_54(){
  return 0;
}
;
_.nonLinear_0 = function nonLinear_26(){
  return true;
}
;
_.setupPins = function setupPins_33(){
  this.sizeX = 3;
  this.sizeY = 5;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 8, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 1, 2, (this.flags & 8) == 0?'dis':'7');
  this.pins[1] = new ChipElm$Pin(this, 3, 2, (this.flags & 8) == 0?'tr':'2');
  this.pins[2] = new ChipElm$Pin(this, 4, 2, (this.flags & 8) == 0?'th':'6');
  this.pins[3] = new ChipElm$Pin(this, 1, 0, (this.flags & 8) == 0?'Vcc':'8');
  this.pins[4] = new ChipElm$Pin(this, 1, 1, (this.flags & 8) == 0?'ctl':'5');
  this.pins[5] = new ChipElm$Pin(this, 2, 3, (this.flags & 8) == 0?'out':'3');
  this.pins[5].state = true;
  this.pins[6] = new ChipElm$Pin(this, 1, 3, (this.flags & 8) == 0?'rst':'4');
  this.pins[7] = new ChipElm$Pin(this, 2, 1, (this.flags & 8) == 0?'gnd':'1');
}
;
_.stamp = function stamp_65(){
  this.ground = (this.flags & 4) != 0?this.nodes[7]:ground;
  $stampResistor(this.nodes[3], this.nodes[4], 5000);
  $stampResistor(this.nodes[4], this.ground, $intern_47);
}
;
_.startIteration = function startIteration_21(){
  var groundVolts, triggered;
  groundVolts = (this.flags & 4) != 0?this.volts[7]:0;
  this.out = this.volts[5] > (this.volts[3] + groundVolts) / 2;
  this.volts[2] > this.volts[4] && (this.out = false);
  triggered = (this.volts[4] + groundVolts) / 2 > this.volts[1];
  (triggered || this.triggerSuppressed) && (this.out = true);
  if (((this.flags & 2) != 0 || (this.flags & 4) != 0) && this.volts[6] < 0.7 + groundVolts) {
    this.out = false;
    this.triggerSuppressed = triggered;
  }
   else 
    this.triggerSuppressed = false;
}
;
_.out = false;
_.triggerSuppressed = false;
var Lcom_lushprojects_circuitjs1_client_TimerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TimerElm', 145);
function $reset_11(this$static){
  if (sim.maxTimeStep == 0)
    return;
  this$static.lenSteps = round_int(this$static.delay / sim.maxTimeStep);
  if (this$static.lenSteps > $intern_46)
    this$static.voltageL = this$static.voltageR = null;
  else {
    this$static.voltageL = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.lenSteps, 15, 1);
    this$static.voltageR = initUnidimensionalArray(D_classLit, $intern_11, 5, this$static.lenSteps, 15, 1);
  }
  this$static.ptr = 0;
  $reset(this$static);
  this$static.lastStepCount = 0;
}

function TransLineElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.delay = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.imped = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.width_0 = (new Integer_0($nextToken(st))).value_0;
  $nextToken(st);
  $reset_11(this);
}

defineClass(76, 4, {4:1, 7:1, 76:1}, TransLineElm);
_.doStep = function doStep_51(){
  var nextPtr;
  if (this.voltageL == null) {
    $stop(sim, 'Transmission line delay too large!');
    return;
  }
  nextPtr = (this.ptr + 1) % this.lenSteps;
  $updateVoltageSource(this.voltSource1, -this.voltageR[nextPtr]);
  $updateVoltageSource(this.voltSource2, -this.voltageL[nextPtr]);
  if ($wnd.Math.abs(this.volts[0]) > 1.0E-5 || $wnd.Math.abs(this.volts[1]) > 1.0E-5) {
    $stop(sim, 'Need to ground transmission line!');
    return;
  }
}
;
_.dumpXml = function dumpXml_79(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'de', this.delay);
  dumpAttr(elem, 'im', this.imped);
  dumpAttr_0(elem, 'wi', this.width_0);
}
;
_.getConnection = function getConnection_40(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_33(n){
  if (n == 0)
    return this.current1;
  if (n == 2)
    return -this.current1;
  if (n == 3)
    return -this.current2;
  return this.current2;
}
;
_.getDumpType = function getDumpType_102(){
  return 171;
}
;
_.getInternalNodeCount = function getInternalNodeCount_14(){
  return 2;
}
;
_.getMatrixConnection = function getMatrixConnection_15(n1, n2){
  return n1 % 2 == n2 % 2;
}
;
_.getPost = function getPost_26(n){
  return this.posts[n];
}
;
_.getPostCount = function getPostCount_75(){
  return 4;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_55(){
  return 2;
}
;
_.getXmlDumpType = function getXmlDumpType_24(){
  return 'tl';
}
;
_.hasGroundConnection = function hasGroundConnection_21(n1){
  return false;
}
;
_.reset_0 = function reset_50(){
  $reset_11(this);
}
;
_.setCurrent = function setCurrent_12(vs, c){
  vs == this.voltSource1?(this.current1 = c):(this.current2 = c);
}
;
_.setPoints = function setPoints_70(){
  var ds, p3, p4, sep;
  $setPoints(this);
  ds = this.dy == 0?sign_0(this.dx):-sign_0(this.dy);
  p3 = $interpPoint_0(this.point1, this.point2, 0, -this.width_0 * ds);
  p4 = $interpPoint_0(this.point1, this.point2, 1, -this.width_0 * ds);
  sep = app.gridSize / 2 | 0;
  $interpPoint_0(this.point1, this.point2, 0, -((this.width_0 / 2 | 0) - sep) * ds);
  $interpPoint_0(this.point1, this.point2, 1, -((this.width_0 / 2 | 0) - sep) * ds);
  $interpPoint_0(this.point1, this.point2, 0, -((this.width_0 / 2 | 0) + sep) * ds);
  $interpPoint_0(this.point1, this.point2, 1, -((this.width_0 / 2 | 0) + sep) * ds);
  this.posts = stampJavaTypeInfo(getClassLiteralForArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, 1), $intern_13, 9, 0, [p3, p4, this.point1, this.point2]);
}
;
_.setVoltageSource = function setVoltageSource_18(n, v){
  if (n == 0) {
    this.voltSource1 = v;
    $setNodes(v, this.nodes[4], this.nodes[0]);
  }
   else {
    this.voltSource2 = v;
    $setNodes(v, this.nodes[5], this.nodes[1]);
  }
}
;
_.stamp = function stamp_66(){
  $stampVoltageSource(this.nodes[4], this.nodes[0], this.voltSource1);
  $stampVoltageSource(this.nodes[5], this.nodes[1], this.voltSource2);
  $stampResistor(this.nodes[2], this.nodes[4], this.imped);
  $stampResistor(this.nodes[3], this.nodes[5], this.imped);
}
;
_.startIteration = function startIteration_22(){
  if (this.voltageL == null) {
    $stop(sim, 'Transmission line delay too large!');
    return;
  }
  this.voltageL[this.ptr] = this.volts[2] - this.volts[0] + this.volts[2] - this.volts[4];
  this.voltageR[this.ptr] = this.volts[3] - this.volts[1] + this.volts[3] - this.volts[5];
}
;
_.stepFinished = function stepFinished_22(){
  if (sim.timeStepCount == this.lastStepCount)
    return;
  this.lastStepCount = sim.timeStepCount;
  this.ptr = (this.ptr + 1) % this.lenSteps;
}
;
_.current1 = 0;
_.current2 = 0;
_.delay = 0;
_.imped = 0;
_.lastStepCount = 0;
_.lenSteps = 0;
_.ptr = 0;
_.width_0 = 0;
var Lcom_lushprojects_circuitjs1_client_TransLineElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TransLineElm', 76);
function $calcEffectiveInductance_0(l0, i, isat){
  var ratio;
  if (isat <= 0)
    return l0;
  ratio = i / isat;
  return l0 / (1 + ratio * ratio);
}

function $computeCoefficients(this$static, l1, l2, m){
  var deti, ts;
  deti = 1 / (l1 * l2 - m * m);
  ts = (this$static.flags & 2) == 0?sim.timeStep_0 / 2:sim.timeStep_0;
  this$static.a1 = l2 * deti * ts;
  this$static.a2 = -m * deti * ts;
  this$static.a3 = -m * deti * ts;
  this$static.a4 = l1 * deti * ts;
}

function TransformerElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  (this.flags & 8) != 0?(this.width_0 = -(32 > (xb - xa < 0?-(xb - xa):xb - xa)?32:xb - xa < 0?-(xb - xa):xb - xa)):(this.width_0 = 32 > (yb - ya < 0?-(yb - ya):yb - ya)?32:yb - ya < 0?-(yb - ya):yb - ya);
  this.inductance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.ratio = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.current_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
  this.curcount = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
  this.current_0[0] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.current_0[1] = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.couplingCoef = 0.999;
  try {
    this.couplingCoef = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.saturationCurrent = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.polarity = (this.flags & 4) != 0?-1:1;
}

defineClass(117, 4, {4:1, 7:1, 117:1}, TransformerElm);
_.calculateCurrent = function calculateCurrent_38(){
  var voltdiff1, voltdiff2;
  voltdiff1 = this.volts[0] - this.volts[2];
  voltdiff2 = this.volts[1] - this.volts[3];
  this.current_0[0] = voltdiff1 * this.a1 + voltdiff2 * this.a2 + this.curSourceValue1;
  this.current_0[1] = voltdiff1 * this.a3 + voltdiff2 * this.a4 + this.curSourceValue2;
}
;
_.doStep = function doStep_52(){
  if (this.saturationCurrent > 0) {
    $stampConductance(this.nodes[0], this.nodes[2], this.a1);
    $stampVCCurrentSource(this.nodes[0], this.nodes[2], this.nodes[1], this.nodes[3], this.a2);
    $stampVCCurrentSource(this.nodes[1], this.nodes[3], this.nodes[0], this.nodes[2], this.a3);
    $stampConductance(this.nodes[1], this.nodes[3], this.a4);
  }
  $stampCurrentSource(this.nodes[0], this.nodes[2], this.curSourceValue1);
  $stampCurrentSource(this.nodes[1], this.nodes[3], this.curSourceValue2);
}
;
_.dumpXml = function dumpXml_80(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'in', this.inductance);
  dumpAttr(elem, 'ra', this.ratio);
  dumpAttr(elem, 'co', this.couplingCoef);
  dumpAttr_0(elem, 'wi', this.width_0);
  this.saturationCurrent != 0 && dumpAttr(elem, 'isat', this.saturationCurrent);
}
;
_.getConnection = function getConnection_41(n1, n2){
  if (n1 == 0 && n2 == 2 || n1 == 2 && n2 == 0)
    return true;
  if (n1 == 1 && n2 == 3 || n1 == 3 && n2 == 1)
    return true;
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_34(n){
  if (n < 2)
    return -this.current_0[n];
  return this.current_0[n - 2];
}
;
_.getDumpType = function getDumpType_103(){
  return 84;
}
;
_.getMatrixConnection = function getMatrixConnection_16(n1, n2){
  return true;
}
;
_.getPost = function getPost_27(n){
  return this.ptEnds[n];
}
;
_.getPostCount = function getPostCount_76(){
  return 4;
}
;
_.nonLinear_0 = function nonLinear_27(){
  return this.saturationCurrent > 0;
}
;
_.reset_0 = function reset_51(){
  this.current_0[0] = this.current_0[1] = this.volts[0] = this.volts[1] = this.volts[2] = this.volts[3] = this.curcount[0] = this.curcount[1] = this.curSourceValue1 = this.curSourceValue2 = 0;
}
;
_.setPoints = function setPoints_71(){
  var cd, ce, dotp, i, vsign, x_0;
  $setPoints(this);
  (this.flags & 8) != 0?(this.point2.x_0 = this.point1.x_0):(this.point2.y_0 = this.point1.y_0);
  this.ptEnds = $newPointArray(4);
  this.ptCoil = $newPointArray(4);
  this.ptCore = $newPointArray(4);
  this.ptEnds[0] = this.point1;
  this.ptEnds[1] = this.point2;
  this.flip = (this.flags & 16) != 0?-1:1;
  $interpPoint_2(this.point1, this.point2, this.ptEnds[2], 0, -this.dsign * this.width_0 * this.flip);
  $interpPoint_2(this.point1, this.point2, this.ptEnds[3], 1, -this.dsign * this.width_0 * this.flip);
  ce = 0.5 - 12 / this.dn;
  cd = 0.5 - 2 / this.dn;
  for (i = 0; i != 4; i += 2) {
    $interpPoint_1(this.ptEnds[i], this.ptEnds[i + 1], this.ptCoil[i], ce);
    $interpPoint_1(this.ptEnds[i], this.ptEnds[i + 1], this.ptCoil[i + 1], 1 - ce);
    $interpPoint_1(this.ptEnds[i], this.ptEnds[i + 1], this.ptCore[i], cd);
    $interpPoint_1(this.ptEnds[i], this.ptEnds[i + 1], this.ptCore[i + 1], 1 - cd);
  }
  if (this.polarity == -1) {
    vsign = (this.flags & 8) != 0?-1:1;
    this.dots = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, $intern_13, 9, 2, 0, 1);
    dotp = $wnd.Math.abs(7 / this.width_0);
    this.dots[0] = $interpPoint_0(this.ptCoil[0], this.ptCoil[2], dotp, -7 * this.dsign * vsign * this.flip);
    this.dots[1] = $interpPoint_0(this.ptCoil[3], this.ptCoil[1], dotp, -7 * this.dsign * vsign * this.flip);
    x_0 = this.ptEnds[1];
    this.ptEnds[1] = this.ptEnds[3];
    this.ptEnds[3] = x_0;
    x_0 = this.ptCoil[1];
    this.ptCoil[1] = this.ptCoil[3];
    this.ptCoil[3] = x_0;
  }
   else 
    this.dots = null;
}
;
_.stamp = function stamp_67(){
  var l1, l2, m;
  l1 = this.inductance;
  l2 = this.inductance * this.ratio * this.ratio;
  m = this.couplingCoef * $wnd.Math.sqrt(l1 * l2);
  $computeCoefficients(this, l1, l2, m);
  if (this.saturationCurrent > 0)
  ;
  else {
    $stampConductance(this.nodes[0], this.nodes[2], this.a1);
    $stampVCCurrentSource(this.nodes[0], this.nodes[2], this.nodes[1], this.nodes[3], this.a2);
    $stampVCCurrentSource(this.nodes[1], this.nodes[3], this.nodes[0], this.nodes[2], this.a3);
    $stampConductance(this.nodes[1], this.nodes[3], this.a4);
  }
}
;
_.startIteration = function startIteration_23(){
  var l1, l2, m, voltdiff1, voltdiff2;
  if (this.saturationCurrent > 0) {
    l1 = $calcEffectiveInductance_0(this.inductance, this.current_0[0], this.saturationCurrent);
    l2 = $calcEffectiveInductance_0(this.inductance * this.ratio * this.ratio, this.current_0[1], this.saturationCurrent * this.ratio);
    m = this.couplingCoef * $wnd.Math.sqrt(l1 * l2);
    $computeCoefficients(this, l1, l2, m);
  }
  voltdiff1 = this.volts[0] - this.volts[2];
  voltdiff2 = this.volts[1] - this.volts[3];
  if ((this.flags & 2) == 0) {
    this.curSourceValue1 = voltdiff1 * this.a1 + voltdiff2 * this.a2 + this.current_0[0];
    this.curSourceValue2 = voltdiff1 * this.a3 + voltdiff2 * this.a4 + this.current_0[1];
  }
   else {
    this.curSourceValue1 = this.current_0[0];
    this.curSourceValue2 = this.current_0[1];
  }
}
;
_.a1 = 0;
_.a2 = 0;
_.a3 = 0;
_.a4 = 0;
_.couplingCoef = 0;
_.curSourceValue1 = 0;
_.curSourceValue2 = 0;
_.flip = 0;
_.inductance = 0;
_.polarity = 0;
_.ratio = 0;
_.saturationCurrent = 0;
_.width_0 = 0;
var Lcom_lushprojects_circuitjs1_client_TransformerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TransformerElm', 117);
function $$init_2(this$static){
}

function $dumpXml_8(this$static, doc){
  var elem;
  this$static.dumped = true;
  elem = $createElement(doc, 'tm');
  dumpAttr_1(elem, 'nm', this$static.name_0);
  dumpAttr_0(elem, 'f', this$static.flags);
  dumpAttr(elem, 'is', this$static.satCur);
  dumpAttr(elem, 'ikf', this$static.invRollOffF);
  dumpAttr(elem, 'ise', this$static.BEleakCur);
  dumpAttr(elem, 'ne', this$static.leakBEemissionCoeff);
  dumpAttr(elem, 'ikr', this$static.invRollOffR);
  dumpAttr(elem, 'isc', this$static.BCleakCur);
  dumpAttr(elem, 'nc', this$static.leakBCemissionCoeff);
  dumpAttr(elem, 'nf', this$static.emissionCoeffF);
  dumpAttr(elem, 'nr', this$static.emissionCoeffR);
  dumpAttr(elem, 'vaf', this$static.invEarlyVoltF);
  dumpAttr(elem, 'var', this$static.invEarlyVoltR);
  dumpAttr(elem, 'br', this$static.betaR);
  if (this$static.junctionCapBE != 0) {
    dumpAttr(elem, 'cje', this$static.junctionCapBE);
    dumpAttr(elem, 'vje', this$static.junctionPotBE);
    dumpAttr(elem, 'mje', this$static.junctionExpBE);
  }
  if (this$static.junctionCapBC != 0) {
    dumpAttr(elem, 'cjc', this$static.junctionCapBC);
    dumpAttr(elem, 'vjc', this$static.junctionPotBC);
    dumpAttr(elem, 'mjc', this$static.junctionExpBC);
  }
  this$static.transitTimeF != 0 && dumpAttr(elem, 'tf', this$static.transitTimeF);
  this$static.transitTimeR != 0 && dumpAttr(elem, 'tr', this$static.transitTimeR);
  $appendChild(castTo(build(getDocumentElement(doc.jsObject)), 55), elem);
}

function $undump_1(this$static, st){
  this$static.flags = (new Integer_0($nextToken(st))).value_0;
  this$static.satCur = __parseAndValidateDouble($nextToken(st));
  this$static.invRollOffF = __parseAndValidateDouble($nextToken(st));
  this$static.BEleakCur = __parseAndValidateDouble($nextToken(st));
  this$static.leakBEemissionCoeff = __parseAndValidateDouble($nextToken(st));
  this$static.invRollOffR = __parseAndValidateDouble($nextToken(st));
  this$static.BCleakCur = __parseAndValidateDouble($nextToken(st));
  this$static.leakBCemissionCoeff = __parseAndValidateDouble($nextToken(st));
  this$static.emissionCoeffF = __parseAndValidateDouble($nextToken(st));
  this$static.emissionCoeffR = __parseAndValidateDouble($nextToken(st));
  this$static.invEarlyVoltF = __parseAndValidateDouble($nextToken(st));
  this$static.invEarlyVoltR = __parseAndValidateDouble($nextToken(st));
  this$static.betaR = __parseAndValidateDouble($nextToken(st));
  try {
    this$static.junctionCapBE = __parseAndValidateDouble($nextToken(st));
    this$static.junctionPotBE = __parseAndValidateDouble($nextToken(st));
    this$static.junctionExpBE = __parseAndValidateDouble($nextToken(st));
    this$static.junctionCapBC = __parseAndValidateDouble($nextToken(st));
    this$static.junctionPotBC = __parseAndValidateDouble($nextToken(st));
    this$static.junctionExpBC = __parseAndValidateDouble($nextToken(st));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  try {
    this$static.transitTimeF = __parseAndValidateDouble($nextToken(st));
    this$static.transitTimeR = __parseAndValidateDouble($nextToken(st));
  }
   catch ($e1) {
    $e1 = toJava($e1);
    if (!instanceOf($e1, 13))
      throw toJs($e1);
  }
}

function TransistorModel(){
  $$init_2(this);
}

function TransistorModel_0(copy){
  $$init_2(this);
  this.flags = copy.flags;
  this.satCur = copy.satCur;
  this.invRollOffF = copy.invRollOffF;
  this.BEleakCur = copy.BEleakCur;
  this.leakBEemissionCoeff = copy.leakBEemissionCoeff;
  this.invRollOffR = copy.invRollOffR;
  this.BCleakCur = copy.BCleakCur;
  this.leakBCemissionCoeff = copy.leakBCemissionCoeff;
  this.emissionCoeffF = copy.emissionCoeffF;
  this.emissionCoeffR = copy.emissionCoeffR;
  this.invEarlyVoltF = copy.invEarlyVoltF;
  this.invEarlyVoltR = copy.invEarlyVoltR;
  this.betaR = copy.betaR;
  this.junctionCapBE = copy.junctionCapBE;
  this.junctionPotBE = copy.junctionPotBE;
  this.junctionExpBE = copy.junctionExpBE;
  this.junctionCapBC = copy.junctionCapBC;
  this.junctionPotBC = copy.junctionPotBC;
  this.junctionExpBC = copy.junctionExpBC;
  this.transitTimeF = copy.transitTimeF;
  this.transitTimeR = copy.transitTimeR;
}

function TransistorModel_1(sc){
  $$init_2(this);
  this.satCur = sc;
  this.emissionCoeffF = this.emissionCoeffR = 1;
  this.leakBEemissionCoeff = 1.5;
  this.leakBCemissionCoeff = 2;
  this.betaR = 1;
  this.junctionCapBE = 0;
  this.junctionCapBC = 0;
  this.junctionPotBE = 0.75;
  this.junctionPotBC = 0.75;
  this.junctionExpBE = 0.33;
  this.junctionExpBC = 0.33;
  this.transitTimeF = 0;
  this.transitTimeR = 0;
}

function addDefaultModel_1(name_0, dm){
  $putStringValue(modelMap_2, name_0, dm);
  dm.builtIn = true;
  dm.name_0 = name_0;
}

function createModelMap_1(){
  if (modelMap_2)
    return;
  modelMap_2 = new HashMap;
  addDefaultModel_1('default', new TransistorModel_1(1.0E-13));
  addDefaultModel_1('spice-default', new TransistorModel_1(1.0E-16));
  loadInternalModel_0('xlm324v2-qpi 0 1.01e-16 333.3333333333333 0 1.5 0 0 2 1 1 0.0034482758620689655 0 1');
  loadInternalModel_0('xlm324v2-qpi 0 1.01e-16 333.3333333333333 0 1.5 0 0 2 1 1 0.0034482758620689655 0 1');
  loadInternalModel_0('xlm324v2-qpa 0 1.01e-16 333.3333333333333 0 1.5 0 0 2 1 1 0.004081632653061225 0 1');
  loadInternalModel_0('xlm324v2-qnq 0 1e-16 200 0 1.5 0 0 2 1 1 0 0 1');
  loadInternalModel_0('xlm324v2-qpq 0 1e-16 333.3333333333333 0 1.5 0 0 2 1 1 0 0 1');
  loadInternalModel_0('~tl431ed-qn_ed 0 1e-16 0 0 1.5 0 0 2 1 1 0.0125 0.02 1');
  loadInternalModel_0('~tl431ed-qn_ed-A1.2 0 1.2e-16 0 0 1.5 0 0 2 1 1 0.0125 0.02 1');
  loadInternalModel_0('~tl431ed-qn_ed-A2.2 0 2.2000000000000002e-16 0 0 1.5 0 0 2 1 1 0.0125 0.02 1');
  loadInternalModel_0('~tl431ed-qn_ed-A0.5 0 5e-17 0 0 1.5 0 0 2 1 1 0.0125 0.02 1');
  loadInternalModel_0('~tl431ed-qp_ed 0 1e-16 0 0 1.5 0 0 2 1 1 0.014285714285714285 0.025 1');
  loadInternalModel_0('~tl431ed-qn_ed-A5 0 5e-16 0 0 1.5 0 0 2 1 1 0.0125 0.02 1');
  loadInternalModel_0('~lm317-qpl-A0.1 0 1e-17 0 0 1.5 0 0 2 1 1 0.02 0 1');
  loadInternalModel_0('~lm317-qnl-A0.2 0 2e-17 0 0 1.5 0 0 2 1 1 0.01 0 1');
  loadInternalModel_0('~lm317-qpl-A0.2 0 2e-17 0 0 1.5 0 0 2 1 1 0.02 0 1');
  loadInternalModel_0('~lm317-qnl-A2 0 2e-16 0 0 1.5 0 0 2 1 1 0.01 0 1');
  loadInternalModel_0('~lm317-qpl-A2 0 2e-16 0 0 1.5 0 0 2 1 1 0.02 0 1');
  loadInternalModel_0('~lm317-qnl-A5 0 5e-16 0 0 1.5 0 0 2 1 1 0.01 0 1');
  loadInternalModel_0('~lm317-qnl-A50 0 5e-15 0 0 1.5 0 0 2 1 1 0.01 0 1');
}

function getModelWithName_3(name_0){
  var lm;
  createModelMap_1();
  lm = castTo($getStringValue(modelMap_2, name_0), 71);
  if (lm)
    return lm;
  lm = new TransistorModel;
  lm.name_0 = name_0;
  $putStringValue(modelMap_2, name_0, lm);
  return lm;
}

function getModelWithNameOrCopy_1(name_0, oldmodel){
  var lm;
  createModelMap_1();
  lm = castTo($getStringValue(modelMap_2, name_0), 71);
  if (lm)
    return lm;
  if (!oldmodel) {
    console.log('model not found: ' + name_0);
    return getModelWithName_3('default');
  }
  lm = new TransistorModel_0(oldmodel);
  lm.name_0 = name_0;
  $putStringValue(modelMap_2, name_0, lm);
  return lm;
}

function loadInternalModel_0(s){
  var st, tm, name_0, dm;
  st = new StringTokenizer(s);
  tm = (name_0 = unescape_0($nextToken(st)) , dm = getModelWithName_3(name_0) , $undump_1(dm, st) , dm);
  tm.builtIn = true;
}

defineClass(71, 1, {7:1, 71:1, 106:1}, TransistorModel, TransistorModel_0, TransistorModel_1);
_.BCleakCur = 0;
_.BEleakCur = 0;
_.betaR = 0;
_.builtIn = false;
_.dumped = false;
_.emissionCoeffF = 0;
_.emissionCoeffR = 0;
_.flags = 0;
_.invEarlyVoltF = 0;
_.invEarlyVoltR = 0;
_.invRollOffF = 0;
_.invRollOffR = 0;
_.junctionCapBC = 0;
_.junctionCapBE = 0;
_.junctionExpBC = 0.33;
_.junctionExpBE = 0.33;
_.junctionPotBC = 0.75;
_.junctionPotBE = 0.75;
_.leakBCemissionCoeff = 0;
_.leakBEemissionCoeff = 0;
_.satCur = 0;
_.transitTimeF = 0;
_.transitTimeR = 0;
var modelMap_2;
var Lcom_lushprojects_circuitjs1_client_TransistorModel_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TransistorModel', 71);
function TriStateElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.busWidth = 1;
  this.r_on = 0.1;
  this.r_off = $intern_20;
  this.r_off_ground = 0;
  this.highVoltage = 5;
  try {
    this.r_on = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.r_off = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.r_off_ground = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.highVoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
}

defineClass(137, 4, {4:1, 7:1, 137:1}, TriStateElm);
_.calculateCurrent = function calculateCurrent_39(){
  var current10, current31, i, intNode, outNode;
  this.current_1 = 0;
  for (i = 0; i < this.busWidth; i++) {
    intNode = 2 * this.busWidth + 1 + i;
    outNode = this.busWidth + i;
    current31 = (this.volts[intNode] - this.volts[outNode]) / this.resistance;
    current10 = this.r_off_ground == 0?0:this.volts[outNode] / this.r_off_ground;
    this.current_1 += current31 - current10;
  }
}
;
_.doStep = function doStep_53(){
  var i, intNode, outNode;
  this.open_0 = this.volts[2 * this.busWidth] < this.highVoltage * 0.5;
  this.resistance = this.open_0?this.r_off:this.r_on;
  for (i = 0; i < this.busWidth; i++) {
    intNode = 2 * this.busWidth + 1 + i;
    outNode = this.busWidth + i;
    $stampResistor(this.nodes[intNode], this.nodes[outNode], this.resistance);
    this.r_off_ground > 0 && $stampResistor(this.nodes[outNode], ground, this.r_off_ground);
    $updateVoltageSource(this.voltageSources[i], this.volts[i] > this.highVoltage * 0.5?this.highVoltage:0);
  }
}
;
_.dumpXml = function dumpXml_81(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ron', this.r_on);
  dumpAttr(elem, 'roff', this.r_off);
  dumpAttr(elem, 'rog', this.r_off_ground);
  dumpAttr(elem, 'hi', this.highVoltage);
  this.busWidth != 1 && dumpAttr_0(elem, 'bw', this.busWidth);
}
;
_.getConnection = function getConnection_42(n1, n2){
  return false;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_35(n){
  if (n >= this.busWidth && n < 2 * this.busWidth)
    return this.current_1 / this.busWidth;
  return 0;
}
;
_.getDumpType = function getDumpType_104(){
  return 180;
}
;
_.getInternalNodeCount = function getInternalNodeCount_15(){
  return this.busWidth;
}
;
_.getMatrixConnection = function getMatrixConnection_17(n1, n2){
  var i;
  for (i = 0; i < this.busWidth; i++)
    if ($comparePair(n1, n2, this.busWidth + i, 2 * this.busWidth + 1 + i))
      return true;
  return false;
}
;
_.getPost = function getPost_28(n){
  if (n < this.busWidth)
    return this.busWidth > 1?new Point_1(this.point1.x_0, this.point1.y_0, n):this.point1;
  if (n < 2 * this.busWidth)
    return this.busWidth > 1?new Point_1(this.point2.x_0, this.point2.y_0, n - this.busWidth):this.point2;
  return this.point3;
}
;
_.getPostCount = function getPostCount_77(){
  return 2 * this.busWidth + 1;
}
;
_.getPostWidth = function getPostWidth_6(n){
  if (n < 2 * this.busWidth)
    return this.busWidth;
  return 1;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_56(){
  return this.busWidth;
}
;
_.getXmlDumpType = function getXmlDumpType_25(){
  return 'ts';
}
;
_.hasGroundConnection = function hasGroundConnection_22(n1){
  return n1 >= this.busWidth && n1 < 2 * this.busWidth;
}
;
_.nonLinear_0 = function nonLinear_28(){
  return true;
}
;
_.setHighVoltage = function setHighVoltage_5(hv){
  this.highVoltage = hv;
}
;
_.setPoints = function setPoints_72(){
  var sign, triPoints, ww;
  $setPoints(this);
  $calcLeads(this, 32);
  $adjustLeadsToGrid(this, (this.flags & 2) != 0, (this.flags & 4) != 0);
  new Point;
  ww = 16;
  16 > this.dn / 2 && (ww = round_int(this.dn / 2));
  triPoints = $newPointArray(3);
  $interpPoint2(this.lead1, this.lead2, triPoints[0], triPoints[1], 0, 18);
  triPoints[2] = $interpPoint(this.lead1, this.lead2, 0.5 + (ww - 2) / 32);
  $createPolygon_1(triPoints);
  $interpPoint(this.point1, this.lead1, 1 - 2 / this.dn);
  sign = (this.flags & 1) == 0?-1:1;
  this.point3 = $interpPoint_0(this.lead1, this.lead2, 0.5, sign * 16);
  $interpPoint_0(this.lead1, this.lead2, 0.5, sign * 10);
}
;
_.setVoltageSource = function setVoltageSource_19(n, v){
  (this.voltageSources == null || this.voltageSources.length != this.busWidth) && (this.voltageSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, this.busWidth, 0, 1));
  this.voltageSources[n] = v;
  $setNodes(v, ground, this.nodes[2 * this.busWidth + 1 + n]);
}
;
_.stamp = function stamp_68(){
  var i;
  for (i = 0; i < this.busWidth; i++) {
    $stampVoltageSource(ground, this.nodes[2 * this.busWidth + 1 + i], this.voltageSources[i]);
  }
}
;
_.busWidth = 0;
_.highVoltage = 0;
_.open_0 = false;
_.r_off = 0;
_.r_off_ground = 0;
_.r_on = 0;
_.resistance = 0;
var Lcom_lushprojects_circuitjs1_client_TriStateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TriStateElm', 137);
function TriacElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.holdingI = 0.0082;
  this.triggerI = $intern_32;
  this.cresistance = 100;
  this.triggerI = __parseAndValidateDouble($nextToken(st));
  this.holdingI = __parseAndValidateDouble($nextToken(st));
  this.cresistance = __parseAndValidateDouble($nextToken(st));
  this.state = ($clinit_Boolean() , $equalsIgnoreCase($nextToken(st)));
  this.diode03 = new Diode(sim);
  $setup(this.diode03, getModelWithName_1('default'));
  this.diode30 = new Diode(sim);
  $setup(this.diode30, getModelWithName_1('default'));
}

defineClass(100, 4, {4:1, 7:1, 100:1}, TriacElm);
_.calculateCurrent = function calculateCurrent_40(){
  this.aresistance == 0?(this.i2 = 0):(this.i2 = (this.volts[3] - this.volts[1]) / this.aresistance);
  this.ig = -(this.volts[1] - this.volts[2]) / this.cresistance;
  this.i1 = -this.i2 - this.ig;
}
;
_.doStep = function doStep_54(){
  $doStep_0(this.diode03, this.volts[0] - this.volts[3]);
  $doStep_0(this.diode30, this.volts[3] - this.volts[0]);
  $stampResistor(this.nodes[3], this.nodes[1], this.aresistance);
}
;
_.dumpXml = function dumpXml_82(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'ti', this.triggerI);
  dumpAttr(elem, 'hi', this.holdingI);
  dumpAttr(elem, 'cr', this.cresistance);
}
;
_.getCurrent = function getCurrent_5(){
  return this.i2;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_36(n){
  if (n == 0)
    return -this.i2;
  if (n == 1)
    return -this.i1;
  return -this.ig;
}
;
_.getDumpType = function getDumpType_105(){
  return 206;
}
;
_.getInternalNodeCount = function getInternalNodeCount_16(){
  return 1;
}
;
_.getPost = function getPost_29(n){
  return n == 0?this.point1:n == 1?this.point2:this.gate[1];
}
;
_.getPostCount = function getPostCount_78(){
  return 3;
}
;
_.getPower = function getPower_11(){
  return (this.volts[0] - this.volts[1]) * this.i2 + (this.volts[2] - this.volts[1]) * this.ig;
}
;
_.getVoltageDiff = function getVoltageDiff_23(){
  return this.volts[0] - this.volts[1];
}
;
_.nonLinear_0 = function nonLinear_29(){
  return true;
}
;
_.reset_0 = function reset_52(){
  this.volts[1] = this.volts[0] = this.volts[2] = 0;
  this.diode03.lastvoltdiff = 0;
  this.diode30.lastvoltdiff = 0;
}
;
_.setPoints = function setPoints_73(){
  var dir_0, gatelen, i, leadlen, p1, p2, p3, sgn;
  $setPoints(this);
  if (abs_0(this.dx) > abs_0(this.dy)) {
    dir_0 = -sign_0(this.dx) * sign_0(this.dy);
    this.dn = abs_0(this.dx);
    this.point2.y_0 = this.point1.y_0;
  }
   else {
    dir_0 = sign_0(this.dy) * sign_0(this.dx);
    this.dn = abs_0(this.dy);
    this.point2.x_0 = this.point1.x_0;
  }
  dir_0 == 0 && (dir_0 = 1);
  $calcLeads(this, 16);
  this.plate1 = $newPointArray(2);
  this.plate2 = $newPointArray(2);
  this.gate = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, this.plate1[0], this.plate1[1], 0, 16);
  $interpPoint2(this.lead1, this.lead2, this.plate2[0], this.plate2[1], 1, 16);
  this.arrows = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_Polygon_2_classLit, $intern_10, 99, 2, 0, 1);
  for (i = 0; i != 2; i++) {
    sgn = -1 + i * 2;
    p1 = $interpPoint_0(this.lead1, this.lead2, i, 8 * sgn);
    p2 = $interpPoint_0(this.lead1, this.lead2, 1 - i, 16 * sgn);
    p3 = $interpPoint_0(this.lead1, this.lead2, 1 - i, 0);
    this.arrows[i] = $createPolygon(p1, p2, p3);
  }
  gatelen = app.gridSize;
  leadlen = (this.dn - 16) / 2;
  gatelen = round_int(gatelen + leadlen % app.gridSize);
  if (leadlen < gatelen) {
    this.x2 = this.x_0;
    this.y2 = this.y_0;
    return;
  }
  $interpPoint_2(this.lead2, this.point2, this.gate[0], gatelen / leadlen, gatelen * dir_0);
  $interpPoint_2(this.lead2, this.point2, this.gate[1], gatelen / leadlen, app.gridSize * 2 * dir_0);
}
;
_.stamp = function stamp_69(){
  $stampResistor(this.nodes[2], this.nodes[1], this.cresistance);
  $stamp_0(this.diode03, this.nodes[0], this.nodes[3]);
  $stamp_0(this.diode30, this.nodes[3], this.nodes[0]);
}
;
_.startIteration = function startIteration_24(){
  $wnd.Math.abs(this.i2) < this.holdingI && (this.state = false);
  $wnd.Math.abs(this.ig) > this.triggerI && (this.state = true);
  this.aresistance = this.state?$intern_32:$intern_50;
}
;
_.aresistance = 0;
_.cresistance = 0;
_.holdingI = 0;
_.i1 = 0;
_.i2 = 0;
_.ig = 0;
_.state = false;
_.triggerI = 0;
var Lcom_lushprojects_circuitjs1_client_TriacElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TriacElm', 100);
function TriodeElm(xa, ya, xb, yb, f, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.mu = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.kg1 = $doubleValue(__parseAndValidateDouble($nextToken(st)));
}

defineClass(139, 4, {4:1, 7:1, 139:1}, TriodeElm);
_.doStep = function doStep_55(){
  var Gds, gm, ids, ival, q, rs, vgk, vpk, vs;
  vs = initUnidimensionalArray(D_classLit, $intern_11, 5, 3, 15, 1);
  vs[0] = this.volts[0];
  vs[1] = this.volts[1];
  vs[2] = this.volts[2];
  vs[1] > this.lastv1 + 0.5 && (vs[1] = this.lastv1 + 0.5);
  vs[1] < this.lastv1 - 0.5 && (vs[1] = this.lastv1 - 0.5);
  vs[2] > this.lastv2 + 0.5 && (vs[2] = this.lastv2 + 0.5);
  vs[2] < this.lastv2 - 0.5 && (vs[2] = this.lastv2 - 0.5);
  vgk = vs[1] - vs[2];
  vpk = vs[0] - vs[2];
  ($wnd.Math.abs(this.lastv0 - vs[0]) > $intern_32 || $wnd.Math.abs(this.lastv1 - vs[1]) > $intern_32 || $wnd.Math.abs(this.lastv2 - vs[2]) > $intern_32) && (sim.converged = false);
  this.lastv0 = vs[0];
  this.lastv1 = vs[1];
  this.lastv2 = vs[2];
  gm = 0;
  ival = vgk + vpk / this.mu;
  this.currentg = 0;
  if (vgk > $intern_32) {
    $stampResistor(this.nodes[1], this.nodes[2], 6000);
    this.currentg = vgk / 6000;
  }
   else 
    $stampResistor(this.nodes[1], this.nodes[2], $intern_31);
  if (ival < 0) {
    Gds = $intern_43;
    ids = vpk * $intern_43;
  }
   else {
    ids = $wnd.Math.pow(ival, 1.5) / this.kg1;
    q = 1.5 * $wnd.Math.sqrt(ival) / this.kg1;
    Gds = q;
    gm = q / this.mu;
  }
  this.currentp = ids;
  this.currentc = ids + this.currentg;
  rs = -ids + Gds * vpk + gm * vgk;
  $stampMatrix(this.nodes[0], this.nodes[0], Gds);
  $stampMatrix(this.nodes[0], this.nodes[2], -Gds - gm);
  $stampMatrix(this.nodes[0], this.nodes[1], gm);
  $stampMatrix(this.nodes[2], this.nodes[0], -Gds);
  $stampMatrix(this.nodes[2], this.nodes[2], Gds + gm);
  $stampMatrix(this.nodes[2], this.nodes[1], -gm);
  $stampRightSide(this.nodes[0], rs);
  $stampRightSide(this.nodes[2], -rs);
}
;
_.dumpXml = function dumpXml_83(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr(elem, 'mu', this.mu);
  dumpAttr(elem, 'kg', this.kg1);
}
;
_.getConnection = function getConnection_43(n1, n2){
  return !(n1 == 1 || n2 == 1);
}
;
_.getCurrent = function getCurrent_6(){
  return this.currentc;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_37(n){
  if (n == 2)
    return this.currentc;
  if (n == 0)
    return -this.currentp;
  return -this.currentg;
}
;
_.getDumpType = function getDumpType_106(){
  return 173;
}
;
_.getMatrixConnection = function getMatrixConnection_18(n1, n2){
  return true;
}
;
_.getPost = function getPost_30(n){
  return n == 0?this.plate[0]:n == 1?this.grid[0]:this.cath[0];
}
;
_.getPostCount = function getPostCount_79(){
  return 3;
}
;
_.getPower = function getPower_12(){
  return (this.volts[0] - this.volts[2]) * this.currentc + (this.volts[1] - this.volts[2]) * this.currentg;
}
;
_.getVoltageDiff = function getVoltageDiff_24(){
  return this.volts[0] - this.volts[2];
}
;
_.nonLinear_0 = function nonLinear_30(){
  return true;
}
;
_.reset_0 = function reset_53(){
  this.volts[0] = this.volts[1] = this.volts[2] = 0;
}
;
_.setPoints = function setPoints_74(){
  var cathw, farw, i, nearw, s;
  $setPoints(this);
  s = (this.flags & 2) != 0?this.dsign:1;
  (this.flags & 1) != 0 && (s = -s);
  this.plate = $newPointArray(4);
  this.grid = $newPointArray(8);
  this.cath = $newPointArray(4);
  this.grid[0] = this.point1;
  nearw = 8 * s;
  $interpPoint_2(this.point1, this.point2, this.plate[1], 1, nearw);
  farw = 32 * s;
  $interpPoint_2(this.point1, this.point2, this.plate[0], 1, farw);
  $interpPoint2(this.point2, this.plate[1], this.plate[2], this.plate[3], 1, 18);
  this.circler = 24;
  $interpPoint_2(this.point1, this.point2, this.grid[1], (this.dn - this.circler) / this.dn, 0);
  for (i = 0; i != 3; i++) {
    $interpPoint_2(this.grid[1], this.point2, this.grid[2 + i * 2], (i * 3 + 1) / 4.5, 0);
    $interpPoint_2(this.grid[1], this.point2, this.grid[3 + i * 2], (i * 3 + 2) / 4.5, 0);
  }
  cathw = 16 * s;
  $interpPoint_0(this.point1, this.point2, 1, -nearw);
  $interpPoint2(this.point2, this.plate[1], this.cath[1], this.cath[2], -1, cathw);
  $interpPoint_2(this.point2, this.plate[1], this.cath[3], -1.2, -cathw);
  $interpPoint_2(this.point2, this.plate[1], this.cath[0], -farw / nearw, cathw);
}
;
_.stamp = function stamp_70(){
}
;
_.circler = 0;
_.currentc = 0;
_.currentg = 0;
_.currentp = 0;
_.kg1 = 0;
_.lastv0 = 0;
_.lastv1 = 0;
_.lastv2 = 0;
_.mu = 0;
var Lcom_lushprojects_circuitjs1_client_TriodeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TriodeElm', 139);
function $limitStep_1(vnew, vold){
  if (vnew > vold + 1)
    return vold + 1;
  if (vnew < vold - 1)
    return vold - 1;
  return vnew;
}

function TunnelDiodeElm(xa, ya, xb, yb, f){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
}

defineClass(238, 4, $intern_14, TunnelDiodeElm);
_.calculateCurrent = function calculateCurrent_41(){
  var i0, voltdiff;
  voltdiff = this.volts[0] - this.volts[1];
  i0 = $intern_57 * $wnd.Math.exp(-0.37);
  this.current_1 = $intern_58 * $wnd.Math.exp($intern_59) * ($wnd.Math.exp(voltdiff / 0.026) - 1) + $intern_58 * (voltdiff / 0.1) * $wnd.Math.exp(1 - voltdiff / 0.1) + $intern_57 * $wnd.Math.exp(voltdiff - 0.37) - i0;
}
;
_.doStep = function doStep_56(){
  var geq, i, i0, nc, voltdiff;
  voltdiff = this.volts[0] - this.volts[1];
  $wnd.Math.abs(voltdiff - this.lastvoltdiff) > $intern_32 && (sim.converged = false);
  voltdiff = $limitStep_1(voltdiff, this.lastvoltdiff);
  this.lastvoltdiff = voltdiff;
  i0 = $intern_57 * $wnd.Math.exp(-0.37);
  i = $intern_58 * $wnd.Math.exp($intern_59) * ($wnd.Math.exp(voltdiff / 0.026) - 1) + $intern_58 * (voltdiff / 0.1) * $wnd.Math.exp(1 - voltdiff / 0.1) + $intern_57 * $wnd.Math.exp(voltdiff - 0.37) - i0;
  geq = $intern_58 * $wnd.Math.exp($intern_59) * $wnd.Math.exp(voltdiff / 0.026) / 0.026 + $intern_58 * $wnd.Math.exp(1 - voltdiff / 0.1) / 0.1 - $wnd.Math.exp(1 - voltdiff / 0.1) * $intern_58 * voltdiff / 0.010000000000000002 + $wnd.Math.exp(voltdiff - 0.37) * $intern_57;
  nc = i - geq * voltdiff;
  $stampConductance(this.nodes[0], this.nodes[1], geq);
  $stampCurrentSource(this.nodes[0], this.nodes[1], nc);
}
;
_.getDumpType = function getDumpType_107(){
  return 175;
}
;
_.nonLinear_0 = function nonLinear_31(){
  return true;
}
;
_.reset_0 = function reset_54(){
  this.lastvoltdiff = this.volts[0] = this.volts[1] = 0;
}
;
_.setPoints = function setPoints_75(){
  var pa;
  $setPoints(this);
  $calcLeads(this, 16);
  this.cathode = $newPointArray(4);
  pa = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, pa[0], pa[1], 0, 8);
  $interpPoint2(this.lead1, this.lead2, this.cathode[0], this.cathode[1], 1, 8);
  $interpPoint2(this.lead1, this.lead2, this.cathode[2], this.cathode[3], 0.8, 8);
  $createPolygon(pa[0], pa[1], this.lead2);
}
;
_.stamp = function stamp_71(){
}
;
_.lastvoltdiff = 0;
var Lcom_lushprojects_circuitjs1_client_TunnelDiodeElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'TunnelDiodeElm', 238);
function $clinit_UnijunctionElm(){
  $clinit_UnijunctionElm = emptyMethod;
  ujtExternalNodes = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [1, 2, 3]);
}

function UnijunctionElm(xa, ya, xb, yb, f){
  var st;
  $clinit_UnijunctionElm();
  CompositeElm.call(this, xa, ya, xb, yb, f);
  this.flags |= 1;
  st = new StringTokenizer_0(ujtModelDump, '/');
  $loadComposite(this, st, ujtModelString, ujtExternalNodes);
  sim.adjustTimeStep = true;
}

defineClass(234, 65, $intern_14, UnijunctionElm);
_.getDumpType = function getDumpType_108(){
  return 417;
}
;
_.getPost = function getPost_31(n){
  return n == 0?this.emitter[0]:n == 1?this.b1[0]:this.b2[0];
}
;
_.getPostCount = function getPostCount_80(){
  return 3;
}
;
_.reset_1 = function reset_55(){
  $reset_2(this);
}
;
_.setPoints = function setPoints_76(){
  var flip, hs2, p1, p2, ra;
  $setPoints(this);
  flip = (this.flags & 2) != 0?-1:1;
  hs2 = 16 * this.dsign * flip;
  this.b1 = $newPointArray(3);
  this.b2 = $newPointArray(3);
  this.emitter = $newPointArray(3);
  p1 = $interpPoint_0(this.point1, this.point2, 0, -hs2);
  p2 = $interpPoint_0(this.point1, this.point2, 1, -hs2);
  $interpPoint2(p1, p2, this.b1[0], this.b2[0], 1, -hs2);
  $interpPoint2(p1, p2, this.b1[1], this.b2[1], 1, -hs2 / 2 | 0);
  $interpPoint2(p1, p2, this.b1[2], this.b2[2], 1 - 10 / this.dn, -hs2 / 2 | 0);
  $interpPoint_2(p1, p2, this.emitter[0], 0, hs2);
  $interpPoint_2(p1, p2, this.emitter[1], 1 - 28 / this.dn, hs2);
  this.emitter[2] = $interpPoint(p1, p2, 1 - 14 / this.dn);
  ra = $newPointArray(4);
  $interpPoint2(p1, p2, ra[0], ra[1], 1 - 13 / this.dn, 16);
  $interpPoint2(p1, p2, ra[2], ra[3], 1 - 10 / this.dn, 16);
  $createPolygon_0(ra[0], ra[1], ra[3], ra[2]);
  $calcArrow(this.emitter[1], this.emitter[2], 8, 3);
}
;
var ujtExternalNodes, ujtModelDump = '2 x2n2646-emitter/0 0 0 0 0 0 0/2 2 1000*a/0 1000000/0 5 0.00028*(a-b)\\p0.00575*(c-d)*e/2 3.5e-11 0 0/0 38.15/0 2518', ujtModelString = 'DiodeElm 1 4\rVoltageElm 4 5\rCCVSElm 4 5 6 0\rResistorElm 0 6\rVCCSElm 5 7 5 7 6 7 5\rCapacitorElm 5 7\rResistorElm 7 2\rResistorElm 3 5';
var Lcom_lushprojects_circuitjs1_client_UnijunctionElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'UnijunctionElm', 234);
function VCOElm(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  ChipElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(243, 10, $intern_18, VCOElm);
_.doStep = function doStep_57(){
  var dir_0, vc, vo;
  vc = this.volts[3] - this.volts[2];
  vo = this.volts[1];
  dir_0 = vo < 2.5?1:-1;
  if (vo < 2.5 && vc > 4.5) {
    vo = 5;
    dir_0 = -1;
  }
  if (vo > 2.5 && vc < 0.5) {
    vo = 0;
    dir_0 = 1;
  }
  $updateVoltageSource(this.pins[1].voltSource, vo);
  $stampMatrix_0(this.nodes[2], this.pins[4].voltSource, dir_0);
  $stampMatrix_0(this.nodes[2], this.pins[5].voltSource, dir_0);
  $stampMatrix_0(this.nodes[3], this.pins[4].voltSource, -dir_0);
  $stampMatrix_0(this.nodes[3], this.pins[5].voltSource, -dir_0);
}
;
_.getDumpType = function getDumpType_109(){
  return 158;
}
;
_.getMatrixConnection = function getMatrixConnection_19(n1, n2){
  return true;
}
;
_.getPostCount = function getPostCount_81(){
  return 6;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_57(){
  return 3;
}
;
_.nonLinear_0 = function nonLinear_32(){
  return true;
}
;
_.setupPins = function setupPins_34(){
  this.sizeX = 2;
  this.sizeY = 4;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, 6, 0, 1);
  this.pins[0] = new ChipElm$Pin(this, 0, 2, 'Vi');
  this.pins[1] = new ChipElm$Pin(this, 3, 2, 'Vo');
  this.pins[1].output = true;
  this.pins[2] = new ChipElm$Pin(this, 0, 3, 'C');
  this.pins[3] = new ChipElm$Pin(this, 1, 3, 'C');
  this.pins[4] = new ChipElm$Pin(this, 2, 3, 'R1');
  this.pins[4].output = true;
  this.pins[5] = new ChipElm$Pin(this, 3, 3, 'R2');
  this.pins[5].output = true;
}
;
_.stamp = function stamp_72(){
  $stampVoltageSource(ground, this.nodes[1], this.pins[1].voltSource);
  $stampVoltageSource_0(this.nodes[0], this.nodes[4], this.pins[4].voltSource, 0);
  $stampVoltageSource_0(ground, this.nodes[5], this.pins[5].voltSource, 5);
  $stampResistor(this.nodes[2], this.nodes[3], $intern_50);
}
;
var Lcom_lushprojects_circuitjs1_client_VCOElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VCOElm', 243);
function VCVSElm(){
  $clinit_ChipElm();
  VCCSElm.call(this);
}

function VCVSElm_0(xa, ya, xb, yb, f, st){
  $clinit_ChipElm();
  VCCSElm_0.call(this, xa, ya, xb, yb, f, st);
}

defineClass(166, 33, $intern_33, VCVSElm, VCVSElm_0);
_.doStep = function doStep_58(){
  var convergeLimit, dv, dx, i, rs, v, v0, v2, vn;
  convergeLimit = $getConvergeLimit();
  for (i = 0; i != this.inputCount; i++) {
    $wnd.Math.abs(this.volts[i] - this.lastVolts[i]) > convergeLimit && (sim.converged = false);
  }
  vn = this.pins[this.inputCount].voltSource;
  if (this.expr) {
    for (i = 0; i != this.inputCount; i++)
      this.exprState.values_0[i] = this.volts[i];
    this.exprState.t = sim.t;
    v0 = $eval(this.expr, this.exprState);
    $wnd.Math.abs(this.volts[this.inputCount] - this.volts[this.inputCount + 1] - v0) > $wnd.Math.abs(v0) * $intern_32 && sim.subIterations < 100 && (sim.converged = false);
    rs = v0;
    for (i = 0; i != this.inputCount; i++) {
      dv = this.volts[i] - this.lastVolts[i];
      $wnd.Math.abs(dv) < $intern_34 && (dv = $intern_34);
      this.exprState.values_0[i] = this.volts[i];
      v = $eval(this.expr, this.exprState);
      this.exprState.values_0[i] = this.volts[i] - dv;
      v2 = $eval(this.expr, this.exprState);
      dx = (v - v2) / dv;
      $wnd.Math.abs(dx) < $intern_34 && (dx = dx > 0?$intern_34:$intern_35);
      $stampMatrix_1(vn, this.nodes[i], -dx);
      rs -= dx * this.volts[i];
      this.exprState.values_0[i] = this.volts[i];
    }
    vn.matrix.rightSide[vn.row - 1] += rs;
  }
  for (i = 0; i != this.inputCount; i++)
    this.lastVolts[i] = this.volts[i];
}
;
_.getDumpType = function getDumpType_110(){
  return 212;
}
;
_.getPostCount = function getPostCount_82(){
  return this.inputCount + 2;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_58(){
  return 1;
}
;
_.hasCurrentOutput = function hasCurrentOutput_2(){
  return false;
}
;
_.setCurrent = function setCurrent_13(vs, c){
  if (this.pins[this.inputCount].voltSource == vs) {
    this.pins[this.inputCount].current_0 = c;
    this.pins[this.inputCount + 1].current_0 = -c;
  }
}
;
_.setVoltageSource = function setVoltageSource_20(j, vs){
  $setVoltageSource(this, j, vs);
  $setNodes(vs, this.nodes[this.inputCount + 1], this.nodes[this.inputCount]);
}
;
_.setupPins = function setupPins_35(){
  var i;
  this.sizeX = 2;
  this.sizeY = this.inputCount > 2?this.inputCount:2;
  this.pins = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_ChipElm$Pin_2_classLit, $intern_10, 6, this.inputCount + 2, 0, 1);
  for (i = 0; i != this.inputCount; i++)
    this.pins[i] = new ChipElm$Pin(this, i, 2, String.fromCharCode(65 + i & $intern_15));
  this.pins[this.inputCount] = new ChipElm$Pin(this, 0, 3, 'V+');
  this.pins[this.inputCount].output = true;
  this.pins[this.inputCount + 1] = new ChipElm$Pin(this, 1, 3, 'V-');
  this.lastVolts = initUnidimensionalArray(D_classLit, $intern_11, 5, this.inputCount, 15, 1);
  this.exprState = new ExprState;
  $allocNodes(this);
}
;
_.stamp = function stamp_73(){
  $stampVoltageSource(this.nodes[this.inputCount + 1], this.nodes[this.inputCount], this.pins[this.inputCount].voltSource);
}
;
_.stepFinished = function stepFinished_23(){
  $updateLastValues(this.exprState, this.volts[this.inputCount] - this.volts[this.inputCount + 1]);
}
;
var Lcom_lushprojects_circuitjs1_client_VCVSElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VCVSElm', 166);
function VarRailElm(xa, ya, xb, yb, st){
  RailElm_0.call(this, xa, ya, xb, yb, 0, st);
  this.sliderText = $nextToken(st);
  while ($hasMoreTokens(st))
    this.sliderText += ' ' + $nextToken(st);
  this.sliderText = $replaceAll(this.sliderText, '%2[bB]', '+');
  this.waveform = 7;
}

defineClass(47, 34, {4:1, 7:1, 34:1, 47:1, 20:1}, VarRailElm);
_.dumpXml = function dumpXml_84(doc, elem){
  $dumpXml_0(this, elem);
  dumpAttr_1(elem, 'st', this.sliderText);
}
;
_.getDumpType = function getDumpType_111(){
  return 172;
}
;
_.getVoltage = function getVoltage_1(){
  return this.frequency;
}
;
var Lcom_lushprojects_circuitjs1_client_VarRailElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VarRailElm', 47);
function VaractorElm(xa, ya, xb, yb, f, st){
  DiodeElm_0.call(this, xa, ya, xb, yb, f, st);
  this.capvoltdiff = $doubleValue(__parseAndValidateDouble($nextToken(st)));
  this.baseCapacitance = $doubleValue(__parseAndValidateDouble($nextToken(st)));
}

defineClass(101, 35, {4:1, 35:1, 7:1, 101:1}, VaractorElm);
_.calculateCurrent = function calculateCurrent_42(){
  this.current_1 = $calculateCurrent_0(this.diode, this.volts[0] - this.volts[this.diodeEndNode]);
  this.current_1 += this.capCurrent;
}
;
_.doStep = function doStep_59(){
  $doStep_0(this.diode, this.volts[0] - this.volts[this.diodeEndNode]);
  $stampResistor(this.nodes[2], this.nodes[1], this.compResistance);
  $updateVoltageSource(this.voltSource_0, this.voltSourceValue);
}
;
_.dumpXml = function dumpXml_85(doc, elem){
  $dumpXml_5(this, doc, elem);
  dumpAttr(elem, 'ca', this.capvoltdiff);
  dumpAttr(elem, 'ba', this.baseCapacitance);
}
;
_.getDumpType = function getDumpType_112(){
  return 176;
}
;
_.getInternalNodeCount = function getInternalNodeCount_17(){
  return 1;
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_59(){
  return 1;
}
;
_.reset_0 = function reset_56(){
  $reset_4(this);
  this.capvoltdiff = 0;
}
;
_.setCurrent = function setCurrent_14(vs, c){
  this.capCurrent = c;
}
;
_.setPoints = function setPoints_77(){
  var arrowPoint, pa;
  $setPoints_8(this);
  pa = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, pa[0], pa[1], 0, 8);
  $interpPoint2(this.lead1, this.lead2, this.cathode_0[0], this.cathode_0[1], 0.6, 8);
  arrowPoint = $interpPoint(this.lead1, this.lead2, 0.6);
  $createPolygon(pa[0], pa[1], arrowPoint);
  this.plate1 = $newPointArray(2);
  this.plate2 = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, this.plate1[0], this.plate1[1], 0.6, 8);
  $interpPoint2(this.lead1, this.lead2, this.plate2[0], this.plate2[1], 1, 8);
}
;
_.setVoltageSource = function setVoltageSource_21(n, v){
  this.voltSource_0 = v;
  $setNodes(v, this.nodes[0], this.nodes[2]);
}
;
_.stamp = function stamp_74(){
  $stamp_1(this);
  $stampVoltageSource(this.nodes[0], this.nodes[2], this.voltSource_0);
}
;
_.startIteration = function startIteration_25(){
  var c0;
  c0 = this.baseCapacitance;
  this.capvoltdiff > 0?(this.capacitance = c0):(this.capacitance = c0 / $wnd.Math.pow(1 - this.capvoltdiff / this.model.fwdrop, 0.5));
  this.compResistance = sim.timeStep_0 / (2 * this.capacitance);
  this.voltSourceValue = -this.capvoltdiff - this.capCurrent * this.compResistance;
}
;
_.stepFinished = function stepFinished_24(){
  this.capvoltdiff = this.volts[0] - this.volts[1];
}
;
_.baseCapacitance = 0;
_.capCurrent = 0;
_.capacitance = 0;
_.capvoltdiff = 0;
_.compResistance = 0;
_.voltSourceValue = 0;
var Lcom_lushprojects_circuitjs1_client_VaractorElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VaractorElm', 101);
function $setNodes(this$static, n1, n2){
  this$static.n1 = n1;
  this$static.n2 = n2;
}

function VoltageSource(){
}

defineClass(37, 1, {37:1}, VoltageSource);
_.row = 0;
var Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'VoltageSource', 37);
function WattmeterElm(xa, ya, xb, yb, st){
  CircuitElm_0.call(this, xa, ya, xb, yb, 0);
  this.increasingP = true;
  this.decreasingP = true;
  this.width_0 = __parseAndValidateInt($nextToken(st), 10);
  try {
    this.meter = __parseAndValidateInt($nextToken(st), 10);
  }
   catch ($e0) {
    $e0 = toJava($e0);
    if (!instanceOf($e0, 13))
      throw toJs($e0);
  }
  this.voltSources = initUnidimensionalArray(Lcom_lushprojects_circuitjs1_client_VoltageSource_2_classLit, $intern_10, 37, 2, 0, 1);
  this.currents_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 2, 15, 1);
}

defineClass(86, 4, {4:1, 7:1, 86:1}, WattmeterElm);
_.dumpXml = function dumpXml_86(doc, elem){
  dumpAttr_1(elem, 'x', this.x_0 + ' ' + this.y_0 + ' ' + this.x2 + ' ' + this.y2);
  dumpAttr_0(elem, 'f', this.flags);
  dumpAttr_0(elem, 'w', this.width_0);
  dumpAttr_0(elem, 'meter', this.meter);
}
;
_.getConnection = function getConnection_44(n1, n2){
  return (n1 / 2 | 0) == (n2 / 2 | 0);
}
;
_.getCurrent = function getCurrent_7(){
  return this.currents_0[1];
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_38(n){
  return n % 2 == 0?-this.currents_0[n / 2 | 0]:this.currents_0[n / 2 | 0];
}
;
_.getDumpType = function getDumpType_113(){
  return 420;
}
;
_.getPost = function getPost_32(n){
  return this.posts[n];
}
;
_.getPostCount = function getPostCount_83(){
  return 4;
}
;
_.getPower = function getPower_13(){
  return (this.volts[2] - this.volts[0]) * this.currents_0[1];
}
;
_.getVoltageDiff = function getVoltageDiff_25(){
  return this.volts[2] - this.volts[0];
}
;
_.getVoltageSourceCount = function getVoltageSourceCount_60(){
  return 2;
}
;
_.hasGroundConnection = function hasGroundConnection_23(n1){
  return false;
}
;
_.setCurrent = function setCurrent_15(vs, c){
  this.currents_0[vs == this.voltSources[0]?0:1] = c;
}
;
_.setPoints = function setPoints_78(){
  var ds, p3, p4, r1, r4, sep;
  $setPoints(this);
  ds = this.dy == 0?sign_0(this.dx):-sign_0(this.dy);
  p3 = $interpPoint_0(this.point1, this.point2, 0, -this.width_0 * ds);
  p4 = $interpPoint_0(this.point1, this.point2, 1, -this.width_0 * ds);
  sep = app.gridSize;
  $interpPoint(this.point1, this.point2, sep / this.dn);
  $interpPoint(this.point1, this.point2, 1 - sep / this.dn);
  $interpPoint(p3, p4, sep / this.dn);
  $interpPoint(p3, p4, 1 - sep / this.dn);
  this.posts = stampJavaTypeInfo(getClassLiteralForArray(Lcom_lushprojects_circuitjs1_client_Point_2_classLit, 1), $intern_13, 9, 0, [p3, p4, this.point1, this.point2]);
  r1 = $interpPoint_0(this.point1, this.point2, sep / this.dn, ds * sep);
  $interpPoint_0(this.point1, this.point2, 1 - sep / this.dn, ds * sep);
  $interpPoint_0(this.point1, this.point2, sep / this.dn, -ds * (sep + this.width_0));
  r4 = $interpPoint_0(this.point1, this.point2, 1 - sep / this.dn, -ds * (sep + this.width_0));
  $interpPoint(r1, r4, 0.5);
  max_1(abs_0(r1.x_0 - r4.x_0) - 5, 5);
}
;
_.setVoltageSource = function setVoltageSource_22(j, vs){
  this.voltSources[j] = vs;
  $setNodes(vs, this.nodes[j * 2], this.nodes[j * 2 + 1]);
}
;
_.stamp = function stamp_75(){
  $stampVoltageSource_0(this.nodes[0], this.nodes[1], this.voltSources[0], 0);
  $stampVoltageSource_0(this.nodes[2], this.nodes[3], this.voltSources[1], 0);
}
;
_.stepFinished = function stepFinished_25(){
  var p;
  p = (this.volts[2] - this.volts[0]) * this.currents_0[1];
  ++this.count;
  this.totalPower += p;
  if (p > this.maxP && this.increasingP) {
    this.maxP = p;
    this.increasingP = true;
    this.decreasingP = false;
  }
  if (p < this.maxP && this.increasingP) {
    this.minP = p;
    this.increasingP = false;
    this.decreasingP = true;
    this.avgPower = this.totalPower / this.count;
    isNaN(this.avgPower) && (this.avgPower = 0);
    this.count = 0;
    this.totalPower = 0;
  }
  if (p < this.minP && this.decreasingP) {
    this.minP = p;
    this.increasingP = false;
    this.decreasingP = true;
  }
  if (p > this.minP && this.decreasingP) {
    this.maxP = p;
    this.increasingP = true;
    this.decreasingP = false;
    this.avgPower = this.totalPower / this.count;
    isNaN(this.avgPower) && (this.avgPower = 0);
    this.count = 0;
    this.totalPower = 0;
  }
  if (p == 0) {
    ++this.zerocount;
    if (this.zerocount > 5) {
      this.totalPower = 0;
      this.avgPower = 0;
      this.maxP = 0;
      this.minP = 0;
    }
  }
   else {
    this.zerocount = 0;
  }
}
;
_.avgPower = 0;
_.count = 0;
_.decreasingP = false;
_.increasingP = false;
_.maxP = 0;
_.meter = 0;
_.minP = 0;
_.totalPower = 0;
_.width_0 = 0;
_.zerocount = 0;
var Lcom_lushprojects_circuitjs1_client_WattmeterElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'WattmeterElm', 86);
function $getPost_3(this$static, n){
  if (this$static.busWidth == 1)
    return n == 0?this$static.point1:this$static.point2;
  if (n < this$static.busWidth)
    return new Point_1(this$static.point1.x_0, this$static.point1.y_0, n);
  return new Point_1(this$static.point2.x_0, this$static.point2.y_0, n - this$static.busWidth);
}

function WireElm(xa, ya, xb, yb, f){
  CircuitElm_0.call(this, xa, ya, xb, yb, f);
  this.busWidth = 1;
}

defineClass(146, 4, {4:1, 7:1, 146:1}, WireElm);
_.getBusWidth = function getBusWidth_2(){
  return this.busWidth;
}
;
_.getConnectedPost = function getConnectedPost_5(){
  return this.point2;
}
;
_.getConnectedPost_0 = function getConnectedPost_6(n){
  if (this.busWidth == 1)
    return n == 0?this.point2:this.point1;
  if (n < this.busWidth)
    return new Point_1(this.point2.x_0, this.point2.y_0, n);
  return new Point_1(this.point1.x_0, this.point1.y_0, n - this.busWidth);
}
;
_.getConnection = function getConnection_45(n1, n2){
  if (this.busWidth == 1)
    return true;
  return $wnd.Math.abs(n1 - n2) == this.busWidth;
}
;
_.getCurrentIntoNode = function getCurrentIntoNode_39(n){
  if (this.currents_0 != null) {
    if (n < this.busWidth)
      return -this.currents_0[n];
    return this.currents_0[n - this.busWidth];
  }
  if (n == 0)
    return -this.current_1;
  return this.current_1;
}
;
_.getDumpType = function getDumpType_114(){
  return 119;
}
;
_.getPost = function getPost_33(n){
  return $getPost_3(this, n);
}
;
_.getPostCount = function getPostCount_84(){
  return this.busWidth * 2;
}
;
_.getPostWidth = function getPostWidth_7(n){
  return this.busWidth;
}
;
_.getPower = function getPower_14(){
  return 0;
}
;
_.getVoltageDiff = function getVoltageDiff_26(){
  return this.volts[0];
}
;
_.isRemovableWire = function isRemovableWire_10(){
  return true;
}
;
_.isWireEquivalent = function isWireEquivalent_12(){
  return true;
}
;
_.setWireCurrent = function setWireCurrent_2(bit, c){
  this.currents_0 != null?(this.currents_0[bit] = c):(this.current_1 = c);
}
;
_.stamp = function stamp_76(){
}
;
_.busWidth = 0;
var Lcom_lushprojects_circuitjs1_client_WireElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'WireElm', 146);
function checkAttr(elem, name_0){
  if (getAttribute(elem.jsObject, name_0) != null)
    throw toJs(new RuntimeException_0('naming conflict: ' + name_0));
}

function dumpAttr(elem, name_0, value_0){
  checkAttr(elem, name_0);
  $setAttribute(elem, name_0, '' + value_0);
}

function dumpAttr_0(elem, name_0, value_0){
  checkAttr(elem, name_0);
  $setAttribute(elem, name_0, '' + value_0);
}

function dumpAttr_1(elem, name_0, value_0){
  checkAttr(elem, name_0);
  value_0 = $replace($replace($replace($replace(value_0, '&', '&amp;'), '"', '&quot;'), "'", '&apos;'), '<', '&lt;');
  $setAttribute(elem, name_0, value_0);
}

function dumpAttr_2(elem, name_0, value_0){
  checkAttr(elem, name_0);
  $setAttribute(elem, name_0, '' + value_0);
}

function XorGateElm(xa, ya, xb, yb, f, st){
  OrGateElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(118, 158, $intern_60, XorGateElm);
_.calcFunction = function calcFunction_1(){
  var f, i;
  f = false;
  for (i = 0; i != this.inputCount; i++)
    f = f ^ $getInput(this, i);
  return f;
}
;
_.getDumpType = function getDumpType_115(){
  return 154;
}
;
var Lcom_lushprojects_circuitjs1_client_XorGateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'XorGateElm', 118);
function XnorGateElm(xa, ya, xb, yb, f, st){
  XorGateElm.call(this, xa, ya, xb, yb, f, st);
}

defineClass(202, 118, $intern_60, XnorGateElm);
_.getDumpType = function getDumpType_116(){
  return 431;
}
;
_.isInverting = function isInverting_2(){
  return true;
}
;
var Lcom_lushprojects_circuitjs1_client_XnorGateElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'XnorGateElm', 202);
function ZenerElm(xa, ya, xb, yb, f, st){
  var zvoltage;
  DiodeElm_0.call(this, xa, ya, xb, yb, f, st);
  if ((f & 2) == 0) {
    zvoltage = $doubleValue(__parseAndValidateDouble($nextToken(st)));
    this.model = getModelWithParameters(this.model.fwdrop, zvoltage);
    this.modelName = this.model.name_0;
    console_0('model name wparams = ' + this.modelName);
  }
  $setup_0(this);
}

defineClass(174, 35, $intern_40, ZenerElm);
_.getDumpType = function getDumpType_117(){
  return 122;
}
;
_.setPoints = function setPoints_79(){
  var pa;
  $setPoints_8(this);
  $calcLeads(this, 16);
  this.cathode = $newPointArray(2);
  this.wing = $newPointArray(2);
  pa = $newPointArray(2);
  $interpPoint2(this.lead1, this.lead2, pa[0], pa[1], 0, 8);
  $interpPoint2(this.lead1, this.lead2, this.cathode[0], this.cathode[1], 1, 8);
  $interpPoint_2(this.cathode[0], this.cathode[1], this.wing[0], -0.2, -8);
  $interpPoint_2(this.cathode[1], this.cathode[0], this.wing[1], -0.2, -8);
  $createPolygon(pa[0], pa[1], this.lead2);
}
;
var Lcom_lushprojects_circuitjs1_client_ZenerElm_2_classLit = createForClass('com.lushprojects.circuitjs1.client', 'ZenerElm', 174);
function DGrowArray(){
  this.data_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 0, 15, 1);
}

defineClass(171, 1, {}, DGrowArray);
var Lcom_lushprojects_circuitjs1_client_matrix_DGrowArray_2_classLit = createForClass('com.lushprojects.circuitjs1.client.matrix', 'DGrowArray', 171);
function $clinit_DMatrixSparseCSC(){
  $clinit_DMatrixSparseCSC = emptyMethod;
  EPS = $wnd.Math.pow(2, -52);
}

function $growMaxLength(this$static, arrayLength, preserveValue){
  var data_0, row_idx;
  if (arrayLength < 0)
    throw toJs(new IllegalArgumentException_0('Negative array length. Overflow?'));
  if (arrayLength > this$static.nz_values.length) {
    data_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, arrayLength, 15, 1);
    row_idx = initUnidimensionalArray(I_classLit, $intern_16, 5, arrayLength, 15, 1);
    if (preserveValue) {
      arraycopy(this$static.nz_values, 0, data_0, 0, this$static.nz_length);
      arraycopy(this$static.nz_rows, 0, row_idx, 0, this$static.nz_length);
    }
    this$static.nz_values = data_0;
    this$static.nz_rows = row_idx;
  }
}

function $reshape(this$static, numRows, numCols, arrayLength){
  if (numRows < 0 || numCols < 0 || arrayLength < 0)
    throw toJs(new IllegalArgumentException_0('Rows, columns, and arrayLength must be not be negative'));
  this$static.numRows = numRows;
  this$static.numCols = numCols;
  $growMaxLength(this$static, arrayLength, false);
  this$static.nz_length = 0;
  numCols + 1 > this$static.col_idx.length?(this$static.col_idx = initUnidimensionalArray(I_classLit, $intern_16, 5, numCols + 1, 15, 1)):fill(this$static.col_idx, numCols + 1);
}

function DMatrixSparseCSC(numRows, numCols, arrayLength){
  $clinit_DMatrixSparseCSC();
  this.nz_values = initUnidimensionalArray(D_classLit, $intern_11, 5, 0, 15, 1);
  this.nz_rows = initUnidimensionalArray(I_classLit, $intern_16, 5, 0, 15, 1);
  if (numRows < 0 || numCols < 0 || arrayLength < 0)
    throw toJs(new IllegalArgumentException_0('Rows, columns, and arrayLength must be not be negative'));
  this.numRows = numRows;
  this.numCols = numCols;
  this.nz_length = 0;
  this.col_idx = initUnidimensionalArray(I_classLit, $intern_16, 5, numCols + 1, 15, 1);
  $growMaxLength(this, arrayLength, false);
}

function convert(circuitMatrix, tol){
  $clinit_DMatrixSparseCSC();
  var dst, i, i0, j, j0, nonzero, value_0;
  nonzero = 0;
  for (i0 = 0; i0 != circuitMatrix.length; i0++)
    for (j0 = 0; j0 != circuitMatrix.length; j0++) {
      circuitMatrix[i0][j0] != 0 && ++nonzero;
    }
  dst = new DMatrixSparseCSC(circuitMatrix.length, circuitMatrix.length, nonzero);
  dst.nz_length = 0;
  dst.col_idx[0] = 0;
  for (i = 0; i != circuitMatrix.length; i++) {
    for (j = 0; j != circuitMatrix.length; j++) {
      value_0 = circuitMatrix[j][i];
      if (!($wnd.Math.abs(value_0) <= tol)) {
        dst.nz_rows[dst.nz_length] = j;
        dst.nz_values[dst.nz_length] = value_0;
        ++dst.nz_length;
      }
    }
    dst.col_idx[i + 1] = dst.nz_length;
  }
  return dst;
}

defineClass(164, 1, {}, DMatrixSparseCSC);
_.numCols = 0;
_.numRows = 0;
_.nz_length = 0;
var EPS = 0;
var Lcom_lushprojects_circuitjs1_client_matrix_DMatrixSparseCSC_2_classLit = createForClass('com.lushprojects.circuitjs1.client.matrix', 'DMatrixSparseCSC', 164);
function IGrowArray(){
  this.data_0 = initUnidimensionalArray(I_classLit, $intern_16, 5, 0, 15, 1);
}

defineClass(170, 1, {}, IGrowArray);
var Lcom_lushprojects_circuitjs1_client_matrix_IGrowArray_2_classLit = createForClass('com.lushprojects.circuitjs1.client.matrix', 'IGrowArray', 170);
function $initialize(this$static, A){
  var i, m, n, o;
  m = A.numRows;
  n = A.numCols;
  o = $wnd.Math.min(m, n);
  $reshape(this$static.L, m, m, 4 * A.nz_length + o);
  this$static.L.nz_length = 0;
  $reshape(this$static.U, m, n, 4 * A.nz_length + o);
  this$static.U.nz_length = 0;
  if (this$static.pinv.length != m) {
    this$static.pinv = initUnidimensionalArray(I_classLit, $intern_16, 5, m, 15, 1);
    this$static.x_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, m, 15, 1);
  }
  for (i = 0; i < m; ++i) {
    this$static.pinv[i] = -1;
    this$static.L.col_idx[i] = 0;
  }
}

function $performLU(this$static, A){
  var a, i, ipiv, k, m, n, p, p0, pivot, t, top_0, w, xi;
  m = A.numRows;
  n = A.numCols;
  w = adjust_0(this$static.gw, m * 2, m);
  for (k = 0; k < n; ++k) {
    this$static.L.col_idx[k] = this$static.L.nz_length;
    this$static.U.col_idx[k] = this$static.U.nz_length;
    this$static.L.nz_length + n > this$static.L.nz_values.length && $growMaxLength(this$static.L, 2 * this$static.L.nz_values.length + n, true);
    this$static.U.nz_length + n > this$static.U.nz_values.length && $growMaxLength(this$static.U, 2 * this$static.U.nz_values.length + n, true);
    top_0 = solveColB(this$static.L, A, k, this$static.x_0, this$static.pinv, this$static.gxi, w);
    xi = this$static.gxi.data_0;
    ipiv = -1;
    a = -1.7976931348623157E308;
    for (p0 = top_0; p0 < n; ++p0) {
      i = xi[p0];
      if (this$static.pinv[i] < 0) {
        if ((t = $wnd.Math.abs(this$static.x_0[i])) > a) {
          a = t;
          ipiv = i;
        }
      }
       else {
        this$static.U.nz_rows[this$static.U.nz_length] = this$static.pinv[i];
        this$static.U.nz_values[this$static.U.nz_length++] = this$static.x_0[i];
      }
    }
    if (ipiv == -1 || a <= 0) {
      return false;
    }
    pivot = this$static.x_0[ipiv];
    this$static.U.nz_rows[this$static.U.nz_length] = k;
    this$static.U.nz_values[this$static.U.nz_length++] = pivot;
    this$static.pinv[ipiv] = k;
    this$static.L.nz_rows[this$static.L.nz_length] = ipiv;
    this$static.L.nz_values[this$static.L.nz_length++] = 1;
    for (p = top_0; p < n; ++p) {
      i = xi[p];
      if (this$static.pinv[i] < 0) {
        this$static.L.nz_rows[this$static.L.nz_length] = i;
        this$static.L.nz_values[this$static.L.nz_length++] = this$static.x_0[i] / pivot;
      }
      this$static.x_0[i] = 0;
    }
  }
  this$static.L.col_idx[n] = this$static.L.nz_length;
  this$static.U.col_idx[n] = this$static.U.nz_length;
  for (k = 0; k < this$static.L.nz_length; ++k) {
    this$static.L.nz_rows[k] = this$static.pinv[this$static.L.nz_rows[k]];
  }
  return true;
}

function $setA(this$static, A){
  this$static.AnumRows = A.numRows;
  return $initialize(this$static, A) , $performLU(this$static, A);
}

function $solve(this$static, B, X){
  var L, U, b, i, i0, var10002, x_0;
  if (B.length != this$static.AnumRows) {
    var10002 = B.length;
    throw toJs(new IllegalArgumentException_0('Unexpected number of rows in B based on shape of A. Found=' + var10002 + ' Expected=' + this$static.AnumRows));
  }
  x_0 = adjust(this$static.gx, X.length);
  b = adjust(this$static.gb, B.length);
  L = this$static.L;
  U = this$static.U;
  for (i0 = 0; i0 < B.length; i0++) {
    b[i0] = B[i0];
  }
  permuteInv(this$static.pinv, b, x_0, X.length);
  solveL(L, x_0);
  solveU(U, x_0);
  for (i = 0; i < X.length; i++) {
    X[i] = x_0[i];
  }
}

function SparseLU(){
  this.gw = new IGrowArray;
  this.L = new DMatrixSparseCSC(0, 0, 0);
  this.U = new DMatrixSparseCSC(0, 0, 0);
  this.x_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, 0, 15, 1);
  this.gxi = new IGrowArray;
  this.pinv = initUnidimensionalArray(I_classLit, $intern_16, 5, 0, 15, 1);
  this.gx = new DGrowArray;
  this.gb = new DGrowArray;
}

function adjust(gwork, desired){
  gwork.data_0.length < desired && (gwork.data_0 = initUnidimensionalArray(D_classLit, $intern_11, 5, desired, 15, 1));
  return gwork.data_0;
}

function adjust_0(gwork, desired, zeroToM){
  var w;
  w = (gwork.data_0.length < desired && (gwork.data_0 = initUnidimensionalArray(I_classLit, $intern_16, 5, desired, 15, 1)) , gwork.data_0);
  checkCriticalArrayBounds(zeroToM, w.length);
  fill0(w, zeroToM);
  return w;
}

function permuteInv(perm, input_0, output, N){
  var k;
  for (k = 0; k < N; ++k) {
    output[perm[k]] = input_0[k];
  }
}

function searchNzRowsInX(G, B, colB, pinv, xi, w){
  var X_rows, i, idx0, idx1, rowB, top_0;
  X_rows = G.numCols;
  if (xi.length < X_rows) {
    throw toJs(new IllegalArgumentException_0('xi must be at least G.numCols=' + G.numCols));
  }
   else if (w.length < 2 * X_rows) {
    throw toJs(new IllegalArgumentException_0('w must be at least 2*G.numCols in length (2*number of rows in X) and first N elements must be zero'));
  }
   else {
    idx0 = B.col_idx[colB];
    idx1 = B.col_idx[colB + 1];
    top_0 = X_rows;
    for (i = idx0; i < idx1; ++i) {
      rowB = B.nz_rows[i];
      rowB < X_rows && w[rowB] == 0 && (top_0 = searchNzRowsInX_DFS(rowB, G, top_0, pinv, xi, w));
    }
    for (i = top_0; i < X_rows; ++i) {
      w[xi[i]] = 0;
    }
    return top_0;
  }
}

function searchNzRowsInX_DFS(rowB, G, top_0, pinv, xi, w){
  var G_col, G_col_new, N, done, head, idx0, idx1, j, jrow;
  N = G.numCols;
  head = 0;
  xi[0] = rowB;
  while (head >= 0) {
    G_col = xi[head];
    G_col_new = pinv[G_col];
    if (w[G_col] == 0) {
      w[G_col] = 1;
      w[N + head] = G_col_new >= 0 && G_col_new < N?G.col_idx[G_col_new]:0;
    }
    done = true;
    idx0 = w[N + head];
    idx1 = G_col_new >= 0 && G_col_new < N?G.col_idx[G_col_new + 1]:0;
    for (j = idx0; j < idx1; ++j) {
      jrow = G.nz_rows[j];
      if (jrow < N && w[jrow] == 0) {
        w[N + head] = j + 1;
        ++head;
        xi[head] = jrow;
        done = false;
        break;
      }
    }
    if (done) {
      --head;
      --top_0;
      xi[top_0] = G_col;
    }
  }
  return top_0;
}

function solveColB(G, B, colB, x_0, pinv, g_xi, w){
  var J, X_rows, idxB0, idxB1, j, p, px, q, top_0, var10001, xi;
  X_rows = G.numCols;
  xi = (g_xi.data_0.length < X_rows && (g_xi.data_0 = initUnidimensionalArray(I_classLit, $intern_16, 5, X_rows, 15, 1)) , g_xi.data_0);
  top_0 = searchNzRowsInX(G, B, colB, pinv, xi, w);
  for (idxB0 = top_0; idxB0 < X_rows; ++idxB0) {
    x_0[xi[idxB0]] = 0;
  }
  idxB0 = B.col_idx[colB];
  idxB1 = B.col_idx[colB + 1];
  for (px = idxB0; px < idxB1; ++px) {
    x_0[B.nz_rows[px]] = B.nz_values[px];
  }
  for (px = top_0; px < X_rows; ++px) {
    j = xi[px];
    J = pinv[j];
    if (J >= 0) {
      x_0[j] /= G.nz_values[G.col_idx[J]];
      p = G.col_idx[J] + 1;
      q = G.col_idx[J + 1];
      while (p < q) {
        var10001 = G.nz_rows[p];
        x_0[var10001] -= G.nz_values[p] * x_0[j];
        ++p;
      }
    }
  }
  return top_0;
}

function solveL(L, x_0){
  var N, col, i, idx0, idx1, row, x_j;
  N = L.numCols;
  idx0 = L.col_idx[0];
  for (col = 0; col < N; ++col) {
    idx1 = L.col_idx[col + 1];
    x_j = x_0[col] /= L.nz_values[idx0];
    for (i = idx0 + 1; i < idx1; ++i) {
      row = L.nz_rows[i];
      x_0[row] -= L.nz_values[i] * x_j;
    }
    idx0 = idx1;
  }
}

function solveU(U, x_0){
  var N, col, i, idx0, idx1, row, x_j;
  N = U.numCols;
  idx1 = U.col_idx[N];
  for (col = N - 1; col >= 0; --col) {
    idx0 = U.col_idx[col];
    x_j = x_0[col] /= U.nz_values[idx1 - 1];
    for (i = idx0; i < idx1 - 1; ++i) {
      row = U.nz_rows[i];
      x_0[row] -= U.nz_values[i] * x_j;
    }
    idx1 = idx0;
  }
}

defineClass(211, 1, {}, SparseLU);
_.AnumRows = 0;
var Lcom_lushprojects_circuitjs1_client_matrix_SparseLU_2_classLit = createForClass('com.lushprojects.circuitjs1.client.matrix', 'SparseLU', 211);
function LS(s){
  var ix, sm;
  if (s == null)
    return null;
  if (s.length == 0) {
    return s;
  }
  sm = castToString($getStringValue(localizationMap, s));
  if (sm != null)
    return sm;
  ix = $indexOf_0(s, fromCodePoint(126));
  if (ix != s.length - 1)
    return s;
  s = s.substr(0, ix);
  sm = castToString($getStringValue(localizationMap, s));
  if (sm != null)
    return sm;
  return s;
}

var localizationMap;
function AbstractStringBuilder(string){
  this.string = string;
}

defineClass(178, 1, {196:1});
_.toString_0 = function toString_13(){
  return this.string;
}
;
var Ljava_lang_AbstractStringBuilder_2_classLit = createForClass('java.lang', 'AbstractStringBuilder', 178);
function ArithmeticException(){
  RuntimeException_0.call(this, 'divide by zero');
}

defineClass(222, 28, $intern_0, ArithmeticException);
var Ljava_lang_ArithmeticException_2_classLit = createForClass('java.lang', 'ArithmeticException', 222);
function IndexOutOfBoundsException(){
  RuntimeException.call(this);
}

function IndexOutOfBoundsException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(123, 28, $intern_0, IndexOutOfBoundsException, IndexOutOfBoundsException_0);
var Ljava_lang_IndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'IndexOutOfBoundsException', 123);
function ArrayIndexOutOfBoundsException(){
  IndexOutOfBoundsException.call(this);
}

function ArrayIndexOutOfBoundsException_0(msg){
  IndexOutOfBoundsException_0.call(this, msg);
}

defineClass(186, 123, $intern_0, ArrayIndexOutOfBoundsException, ArrayIndexOutOfBoundsException_0);
var Ljava_lang_ArrayIndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'ArrayIndexOutOfBoundsException', 186);
function ArrayStoreException(){
  RuntimeException.call(this);
}

function ArrayStoreException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(182, 28, $intern_0, ArrayStoreException, ArrayStoreException_0);
var Ljava_lang_ArrayStoreException_2_classLit = createForClass('java.lang', 'ArrayStoreException', 182);
function $clinit_Boolean(){
  $clinit_Boolean = emptyMethod;
}

function $booleanValue(this$static){
  return checkCriticalNotNull(this$static) , this$static;
}

booleanCastMap = {3:1, 106:1};
var Ljava_lang_Boolean_2_classLit = createForClass('java.lang', 'Boolean', 275);
function digit(c, radix){
  if (radix < 2 || radix > 36) {
    return -1;
  }
  if (c >= 48 && c < 48 + $wnd.Math.min(radix, 10)) {
    return c - 48;
  }
  if (c >= 97 && c < radix + 97 - 10) {
    return c - 97 + 10;
  }
  if (c >= 65 && c < radix + 65 - 10) {
    return c - 65 + 10;
  }
  return -1;
}

function ClassCastException(){
  RuntimeException_0.call(this, null);
}

defineClass(213, 28, $intern_0, ClassCastException);
var Ljava_lang_ClassCastException_2_classLit = createForClass('java.lang', 'ClassCastException', 213);
function __parseAndValidateDouble(s){
  floatRegex == null && (floatRegex = new RegExp('^\\s*[+-]?(NaN|Infinity|((\\d+\\.?\\d*)|(\\.\\d+))([eE][+-]?\\d+)?[dDfF]?)\\s*$'));
  if (!floatRegex.test(s)) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
  return parseFloat(s);
}

function __parseAndValidateInt(s, radix){
  var i, isTooLow, length_0, startIndex, toReturn;
  if (s == null) {
    throw toJs(new NumberFormatException('null'));
  }
  if (radix < 2 || radix > 36) {
    throw toJs(new NumberFormatException('radix ' + radix + ' out of range'));
  }
  length_0 = s.length;
  startIndex = length_0 > 0 && (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0) == 45 || (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0) == 43))?1:0;
  for (i = startIndex; i < length_0; i++) {
    if (digit((checkCriticalStringElementIndex(i, s.length) , s.charCodeAt(i)), radix) == -1) {
      throw toJs(new NumberFormatException('For input string: "' + s + '"'));
    }
  }
  toReturn = parseInt(s, radix);
  isTooLow = toReturn < -2147483648;
  if (isNaN(toReturn)) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
   else if (isTooLow || toReturn > $intern_6) {
    throw toJs(new NumberFormatException('For input string: "' + s + '"'));
  }
  return toReturn;
}

function __parseAndValidateLong(s){
  var c, firstTime, head, i, length_0, maxDigits, minValue, negative, orig, radixPower, toReturn;
  if (s == null) {
    throw toJs(new NumberFormatException('null'));
  }
  orig = s;
  length_0 = s.length;
  negative = false;
  if (length_0 > 0) {
    c = (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0));
    if (c == 45 || c == 43) {
      s = s.substr(1);
      --length_0;
      negative = c == 45;
    }
  }
  if (length_0 == 0) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  while (s.length > 0 && (checkCriticalStringElementIndex(0, s.length) , s.charCodeAt(0) == 48)) {
    s = s.substr(1);
    --length_0;
  }
  if (length_0 > ($clinit_Number$__ParseLong() , maxLengthForRadix)[10]) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  for (i = 0; i < length_0; i++) {
    if (digit((checkCriticalStringElementIndex(i, s.length) , s.charCodeAt(i)), 10) == -1) {
      throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
    }
  }
  toReturn = 0;
  maxDigits = maxDigitsForRadix[10];
  radixPower = maxDigitsRadixPower[10];
  minValue = neg_1(maxValueForRadix[10]);
  firstTime = true;
  head = length_0 % maxDigits;
  if (head > 0) {
    toReturn = -parseInt(s.substr(0, head), 10);
    s = s.substr(head);
    length_0 -= head;
    firstTime = false;
  }
  while (length_0 >= maxDigits) {
    head = parseInt(s.substr(0, maxDigits), 10);
    s = s.substr(maxDigits);
    length_0 -= maxDigits;
    if (firstTime) {
      firstTime = false;
    }
     else {
      if (compare_0(toReturn, minValue) < 0) {
        throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
      }
      toReturn = mul_0(toReturn, radixPower);
    }
    toReturn = sub_1(toReturn, head);
  }
  if (compare_0(toReturn, 0) > 0) {
    throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
  }
  if (!negative) {
    toReturn = neg_1(toReturn);
    if (compare_0(toReturn, 0) < 0) {
      throw toJs(new NumberFormatException('For input string: "' + orig + '"'));
    }
  }
  return toReturn;
}

defineClass(160, 1, {3:1, 160:1});
var floatRegex;
var Ljava_lang_Number_2_classLit = createForClass('java.lang', 'Number', 160);
function $doubleValue(this$static){
  return checkCriticalNotNull(this$static) , this$static;
}

function isInfinite(x_0){
  return !isNaN(x_0) && !isFinite(x_0);
}

doubleCastMap = {3:1, 106:1, 160:1};
var Ljava_lang_Double_2_classLit = createForClass('java.lang', 'Double', 276);
function IllegalArgumentException(){
  RuntimeException.call(this);
}

function IllegalArgumentException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(12, 28, $intern_61, IllegalArgumentException, IllegalArgumentException_0);
var Ljava_lang_IllegalArgumentException_2_classLit = createForClass('java.lang', 'IllegalArgumentException', 12);
function IllegalStateException(s){
  RuntimeException_0.call(this, s);
}

defineClass(122, 28, $intern_0, IllegalStateException);
var Ljava_lang_IllegalStateException_2_classLit = createForClass('java.lang', 'IllegalStateException', 122);
function Integer(value_0){
  this.value_0 = value_0;
}

function Integer_0(s){
  this.value_0 = __parseAndValidateInt(s, 10);
}

function highestOneBit(i){
  var rtn;
  if (i < 0) {
    return -2147483648;
  }
   else if (i == 0) {
    return 0;
  }
   else {
    for (rtn = 1073741824; (rtn & i) == 0; rtn >>= 1)
    ;
    return rtn;
  }
}

function numberOfLeadingZeros_0(i){
  var m, n, y_0;
  if (i < 0) {
    return 0;
  }
   else if (i == 0) {
    return 32;
  }
   else {
    y_0 = -(i >> 16);
    m = y_0 >> 16 & 16;
    n = 16 - m;
    i = i >> m;
    y_0 = i - 256;
    m = y_0 >> 16 & 8;
    n += m;
    i <<= m;
    y_0 = i - 4096;
    m = y_0 >> 16 & 4;
    n += m;
    i <<= m;
    y_0 = i - $intern_44;
    m = y_0 >> 16 & 2;
    n += m;
    i <<= m;
    y_0 = i >> 14;
    m = y_0 & ~(y_0 >> 1);
    return n + 2 - m;
  }
}

function numberOfTrailingZeros(i){
  var r, rtn;
  if (i == 0) {
    return 32;
  }
   else {
    rtn = 0;
    for (r = 1; (r & i) == 0; r <<= 1) {
      ++rtn;
    }
    return rtn;
  }
}

function signum(i){
  return i == 0?0:i < 0?-1:1;
}

function toString_16(value_0, radix){
  var number;
  if (radix == 10 || radix < 2 || radix > 36) {
    return '' + value_0;
  }
  return number = value_0 , number.toString(radix);
}

function valueOf(i){
  var rebase, result;
  if (i > -129 && i < 128) {
    rebase = i + 128;
    result = ($clinit_Integer$BoxedValues() , boxedValues)[rebase];
    !result && (result = boxedValues[rebase] = new Integer(i));
    return result;
  }
  return new Integer(i);
}

defineClass(18, 160, {3:1, 106:1, 18:1, 160:1}, Integer, Integer_0);
_.equals_0 = function equals_3(o){
  return instanceOf(o, 18) && castTo(o, 18).value_0 == this.value_0;
}
;
_.hashCode_0 = function hashCode_3(){
  return this.value_0;
}
;
_.toString_0 = function toString_15(){
  return '' + this.value_0;
}
;
_.value_0 = 0;
var Ljava_lang_Integer_2_classLit = createForClass('java.lang', 'Integer', 18);
function $clinit_Integer$BoxedValues(){
  $clinit_Integer$BoxedValues = emptyMethod;
  boxedValues = initUnidimensionalArray(Ljava_lang_Integer_2_classLit, $intern_10, 18, 256, 0, 1);
}

var boxedValues;
function cosh(x_0){
  return ($wnd.Math.exp(x_0) + $wnd.Math.exp(-x_0)) / 2;
}

function sinh(x_0){
  return x_0 == 0?0:($wnd.Math.exp(x_0) - $wnd.Math.exp(-x_0)) / 2;
}

function tanh(x_0){
  var e2x;
  if (x_0 == 0) {
    return x_0;
  }
   else if (!isNaN(x_0) && !isFinite(x_0)) {
    return x_0 == 0 || isNaN(x_0)?x_0:x_0 < 0?-1:1;
  }
   else {
    e2x = $wnd.Math.exp(2 * x_0);
    return (e2x - 1) / (e2x + 1);
  }
}

defineClass(301, 1, {});
function NegativeArraySizeException(message){
  RuntimeException_0.call(this, message);
}

defineClass(246, 28, $intern_0, NegativeArraySizeException);
var Ljava_lang_NegativeArraySizeException_2_classLit = createForClass('java.lang', 'NegativeArraySizeException', 246);
function NullPointerException(){
  RuntimeException.call(this);
}

function NullPointerException_0(message){
  RuntimeException_0.call(this, message);
}

defineClass(180, 161, $intern_0, NullPointerException, NullPointerException_0);
_.createError = function createError_0(msg){
  return new TypeError(msg);
}
;
var Ljava_lang_NullPointerException_2_classLit = createForClass('java.lang', 'NullPointerException', 180);
function $clinit_Number$__ParseLong(){
  $clinit_Number$__ParseLong = emptyMethod;
  var i;
  maxDigitsForRadix = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [-1, -1, 30, 19, 15, 13, 11, 11, 10, 9, 9, 8, 8, 8, 8, 7, 7, 7, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 5]);
  maxDigitsRadixPower = initUnidimensionalArray(I_classLit, $intern_16, 5, 37, 15, 1);
  maxLengthForRadix = stampJavaTypeInfo(getClassLiteralForArray(I_classLit, 1), $intern_16, 5, 15, [-1, -1, 63, 40, 32, 28, 25, 23, 21, 20, 19, 19, 18, 18, 17, 17, 16, 16, 16, 15, 15, 15, 15, 14, 14, 14, 14, 14, 14, 13, 13, 13, 13, 13, 13, 13, 13]);
  maxValueForRadix = initUnidimensionalArray(J_classLit, $intern_16, 5, 37, 14, 1);
  for (i = 2; i <= 36; i++) {
    maxDigitsRadixPower[i] = round_int($wnd.Math.pow(i, maxDigitsForRadix[i]));
    maxValueForRadix[i] = div({l:$intern_1, m:$intern_1, h:524287}, maxDigitsRadixPower[i]);
  }
}

var maxDigitsForRadix, maxDigitsRadixPower, maxLengthForRadix, maxValueForRadix;
function NumberFormatException(message){
  IllegalArgumentException_0.call(this, message);
}

defineClass(39, 12, $intern_61, NumberFormatException);
var Ljava_lang_NumberFormatException_2_classLit = createForClass('java.lang', 'NumberFormatException', 39);
function $charAt(this$static, index_0){
  checkCriticalStringElementIndex(index_0, this$static.length);
  return this$static.charCodeAt(index_0);
}

function $compareTo(this$static, other){
  var a, b;
  a = (checkCriticalNotNull(this$static) , this$static);
  b = (checkCriticalNotNull(other) , other);
  return a == b?0:a < b?-1:1;
}

function $endsWith(this$static){
  var suffixlength;
  suffixlength = 'dt'.length;
  return $equals_0(this$static.substr(this$static.length - suffixlength, suffixlength), 'dt');
}

function $equals_0(this$static, other){
  return checkCriticalNotNull(this$static) , this$static === other;
}

function $equalsIgnoreCase(other){
  checkCriticalNotNull('true');
  if (other == null) {
    return false;
  }
  if ($equals_0('true', other)) {
    return true;
  }
  return 'true'.length == other.length && $equals_0('true'.toLowerCase(), other.toLowerCase());
}

function $indexOf(this$static, codePoint, startIndex){
  return $indexOf_1(this$static, fromCodePoint(codePoint), startIndex);
}

function $indexOf_0(this$static, str){
  return this$static.indexOf(str);
}

function $indexOf_1(this$static, str, startIndex){
  return this$static.indexOf(str, startIndex);
}

function $matches(this$static, regex){
  return (new RegExp('^(' + regex + ')$')).test(this$static);
}

function $replace(this$static, from, to){
  var regex, replacement;
  regex = $replaceAll(from, '([/\\\\\\.\\*\\+\\?\\|\\(\\)\\[\\]\\{\\}$^])', '\\\\$1');
  replacement = $replaceAll($replaceAll(to, '\\\\', '\\\\\\\\'), '\\$', '\\\\$');
  return $replaceAll(this$static, regex, replacement);
}

function $replaceAll(this$static, regex, replace){
  replace = translateReplaceString(replace);
  return this$static.replace(new RegExp(regex, 'g'), replace);
}

function $split(this$static, regex, maxMatch){
  var compiled, count, lastNonEmpty, lastTrail, matchIndex, matchObj, out, trail;
  compiled = new RegExp(regex, 'g');
  out = initUnidimensionalArray(Ljava_lang_String_2_classLit, $intern_36, 2, 0, 6, 1);
  count = 0;
  trail = this$static;
  lastTrail = null;
  while (true) {
    matchObj = compiled.exec(trail);
    if (matchObj == null || trail == '' || count == maxMatch - 1 && maxMatch > 0) {
      out[count] = trail;
      break;
    }
     else {
      matchIndex = matchObj.index;
      out[count] = trail.substr(0, matchIndex);
      trail = $substring_0(trail, matchIndex + matchObj[0].length, trail.length);
      compiled.lastIndex = 0;
      if (lastTrail == trail) {
        out[count] = trail.substr(0, 1);
        trail = trail.substr(1);
      }
      lastTrail = trail;
      ++count;
    }
  }
  if (maxMatch == 0 && this$static.length > 0) {
    lastNonEmpty = out.length;
    while (lastNonEmpty > 0 && out[lastNonEmpty - 1] == '') {
      --lastNonEmpty;
    }
    lastNonEmpty < out.length && (out.length = lastNonEmpty);
  }
  return out;
}

function $startsWith(this$static, prefix){
  return $equals_0(this$static.substr(0, prefix.length), prefix);
}

function $substring(this$static, beginIndex){
  return this$static.substr(beginIndex);
}

function $substring_0(this$static, beginIndex, endIndex){
  return this$static.substr(beginIndex, endIndex - beginIndex);
}

function $trim(this$static){
  var end, length_0, start_0;
  length_0 = this$static.length;
  start_0 = 0;
  while (start_0 < length_0 && (checkCriticalStringElementIndex(start_0, this$static.length) , this$static.charCodeAt(start_0) <= 32)) {
    ++start_0;
  }
  end = length_0;
  while (end > start_0 && (checkCriticalStringElementIndex(end - 1, this$static.length) , this$static.charCodeAt(end - 1) <= 32)) {
    --end;
  }
  return start_0 > 0 || end < length_0?this$static.substr(start_0, end - start_0):this$static;
}

function fromCodePoint(codePoint){
  var hiSurrogate, loSurrogate;
  if (codePoint >= 65536) {
    hiSurrogate = 55296 + (codePoint - 65536 >> 10 & 1023) & $intern_15;
    loSurrogate = 56320 + (codePoint - 65536 & 1023) & $intern_15;
    return String.fromCharCode(hiSurrogate) + ('' + String.fromCharCode(loSurrogate));
  }
   else {
    return String.fromCharCode(codePoint & $intern_15);
  }
}

function translateReplaceString(replaceStr){
  var pos;
  pos = 0;
  while (0 <= (pos = replaceStr.indexOf('\\', pos))) {
    checkCriticalStringElementIndex(pos + 1, replaceStr.length);
    replaceStr.charCodeAt(pos + 1) == 36?(replaceStr = replaceStr.substr(0, pos) + '$' + $substring(replaceStr, ++pos)):(replaceStr = replaceStr.substr(0, pos) + ('' + $substring(replaceStr, ++pos)));
  }
  return replaceStr;
}

stringCastMap = {3:1, 196:1, 106:1, 2:1};
var Ljava_lang_String_2_classLit = createForClass('java.lang', 'String', 2);
function $append(this$static){
  this$static.string += ' ';
  return this$static;
}

function $append_0(this$static, x_0){
  this$static.string += x_0;
  return this$static;
}

function $append_1(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function $append_2(this$static, x_0){
  this$static.string += '' + x_0;
  return this$static;
}

function StringBuilder(){
  AbstractStringBuilder.call(this, '');
}

function StringBuilder_0(s){
  AbstractStringBuilder.call(this, (checkCriticalNotNull(s) , s));
}

defineClass(44, 178, {196:1}, StringBuilder, StringBuilder_0);
var Ljava_lang_StringBuilder_2_classLit = createForClass('java.lang', 'StringBuilder', 44);
function StringIndexOutOfBoundsException(message){
  IndexOutOfBoundsException_0.call(this, message);
}

defineClass(217, 123, $intern_0, StringIndexOutOfBoundsException);
var Ljava_lang_StringIndexOutOfBoundsException_2_classLit = createForClass('java.lang', 'StringIndexOutOfBoundsException', 217);
function arraycopy(src_0, srcOfs, dest, destOfs, len){
  var destArray, destComp, destEnd, destType, destlen, srcArray, srcComp, srcType, srclen;
  checkCriticalNotNull_0(src_0, 'src');
  checkCriticalNotNull_0(dest, 'dest');
  srcType = getClass__Ljava_lang_Class___devirtual$(src_0);
  destType = getClass__Ljava_lang_Class___devirtual$(dest);
  checkCriticalArrayType_0((srcType.modifiers & 4) != 0, 'srcType is not an array');
  checkCriticalArrayType_0((destType.modifiers & 4) != 0, 'destType is not an array');
  srcComp = srcType.componentType;
  destComp = destType.componentType;
  checkCriticalArrayType_0((srcComp.modifiers & 1) != 0?srcComp == destComp:(destComp.modifiers & 1) == 0, "Array types don't match");
  srclen = src_0.length;
  destlen = dest.length;
  if (srcOfs < 0 || destOfs < 0 || len < 0 || srcOfs + len > srclen || destOfs + len > destlen) {
    throw toJs(new IndexOutOfBoundsException);
  }
  if ((srcComp.modifiers & 1) == 0 && srcType != destType) {
    srcArray = castToArray(src_0);
    destArray = castToArray(dest);
    if (maskUndefined(src_0) === maskUndefined(dest) && srcOfs < destOfs) {
      srcOfs += len;
      for (destEnd = destOfs + len; destEnd-- > destOfs;) {
        setCheck(destArray, destEnd, srcArray[--srcOfs]);
      }
    }
     else {
      for (destEnd = destOfs + len; destOfs < destEnd;) {
        setCheck(destArray, destOfs++, srcArray[srcOfs++]);
      }
    }
  }
   else 
    len > 0 && copy_0(src_0, srcOfs, dest, destOfs, len, true);
}

defineClass(305, 1, {});
function $addAll(this$static, c){
  var changed, e, e$iterator, old;
  checkCriticalNotNull(c);
  changed = false;
  for (e$iterator = new ArrayList$1(c.arrayList); e$iterator.i < e$iterator.this$01.array.length;) {
    e = $next_0(e$iterator);
    changed = changed | (old = $put(this$static.map_0, e, this$static) , old == null);
  }
  return changed;
}

function $advanceToFind(this$static, o){
  var e, iter;
  for (iter = this$static.iterator(); iter.hasNext_0();) {
    e = iter.next_0();
    if (maskUndefined(o) === maskUndefined(e) || o != null && equals_Ljava_lang_Object__Z__devirtual$(o, e)) {
      return true;
    }
  }
  return false;
}

function $containsAll(this$static, c){
  var e, e$iterator;
  checkCriticalNotNull(c);
  for (e$iterator = c.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_0();
    if (!this$static.contains(e)) {
      return false;
    }
  }
  return true;
}

function $toString_0(this$static){
  var e, e$iterator, joiner;
  joiner = new StringJoiner('[', ']');
  for (e$iterator = this$static.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_0();
    $add_1(joiner, e === this$static?'(this Collection)':e == null?'null':toString_2(e));
  }
  return !joiner.builder?joiner.emptyValue:joiner.suffix.length == 0?joiner.builder.string:joiner.builder.string + ('' + joiner.suffix);
}

defineClass(266, 1, {});
_.contains = function contains(o){
  return $advanceToFind(this, o);
}
;
_.toString_0 = function toString_17(){
  return $toString_0(this);
}
;
var Ljava_util_AbstractCollection_2_classLit = createForClass('java.util', 'AbstractCollection', 266);
function $containsEntry(this$static, entry){
  var key, ourValue, value_0;
  key = entry.getKey();
  value_0 = entry.getValue();
  ourValue = instanceOfString(key)?$getStringValue(this$static, key):getEntryValueOrNull($getEntry(this$static.hashCodeMap, key));
  if (!(maskUndefined(value_0) === maskUndefined(ourValue) || value_0 != null && equals_Ljava_lang_Object__Z__devirtual$(value_0, ourValue))) {
    return false;
  }
  if (ourValue == null && !(instanceOfString(key)?$hasStringValue(this$static, key):!!$getEntry(this$static.hashCodeMap, key))) {
    return false;
  }
  return true;
}

function $putAll(this$static, map_0){
  var e, e$iterator;
  checkCriticalNotNull(map_0);
  for (e$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(map_0)).this$01); e$iterator.hasNext;) {
    e = $next(e$iterator);
    $put(this$static, e.getKey(), e.getValue());
  }
}

function $toString_1(this$static, o){
  return o === this$static?'(this Map)':o == null?'null':toString_2(o);
}

function getEntryValueOrNull(entry){
  return !entry?null:entry.getValue();
}

defineClass(279, 1, {194:1});
_.equals_0 = function equals_4(obj){
  var entry, entry$iterator, otherMap;
  if (obj === this) {
    return true;
  }
  if (!instanceOf(obj, 22)) {
    return false;
  }
  otherMap = castTo(obj, 194);
  if (this.hashCodeMap.size_0 + this.stringMap.size_0 != otherMap.hashCodeMap.size_0 + otherMap.stringMap.size_0) {
    return false;
  }
  for (entry$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(otherMap)).this$01); entry$iterator.hasNext;) {
    entry = $next(entry$iterator);
    if (!$containsEntry(this, entry)) {
      return false;
    }
  }
  return true;
}
;
_.hashCode_0 = function hashCode_4(){
  return hashCode_9(new AbstractHashMap$EntrySet(this));
}
;
_.toString_0 = function toString_18(){
  var entry, entry$iterator, joiner;
  joiner = new StringJoiner('{', '}');
  for (entry$iterator = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(this)).this$01); entry$iterator.hasNext;) {
    entry = $next(entry$iterator);
    $add_1(joiner, $toString_1(this, entry.getKey()) + '=' + $toString_1(this, entry.getValue()));
  }
  return !joiner.builder?joiner.emptyValue:joiner.suffix.length == 0?joiner.builder.string:joiner.builder.string + ('' + joiner.suffix);
}
;
var Ljava_util_AbstractMap_2_classLit = createForClass('java.util', 'AbstractMap', 279);
function $containsKey(this$static, key){
  return instanceOfString(key)?$hasStringValue(this$static, key):!!$getEntry(this$static.hashCodeMap, key);
}

function $get(this$static, key){
  return instanceOfString(key)?$getStringValue(this$static, key):getEntryValueOrNull($getEntry(this$static.hashCodeMap, key));
}

function $getStringValue(this$static, key){
  return key == null?getEntryValueOrNull($getEntry(this$static.hashCodeMap, null)):$get_1(this$static.stringMap, key);
}

function $hasStringValue(this$static, key){
  return key == null?!!$getEntry(this$static.hashCodeMap, null):$contains_1(this$static.stringMap, key);
}

function $put(this$static, key, value_0){
  return instanceOfString(key)?$putStringValue(this$static, key, value_0):$put_0(this$static.hashCodeMap, key, value_0);
}

function $putStringValue(this$static, key, value_0){
  return key == null?$put_0(this$static.hashCodeMap, null, value_0):$put_1(this$static.stringMap, key, value_0);
}

function $remove(this$static, key){
  return $remove_1(this$static.hashCodeMap, key);
}

function $removeStringValue(this$static, key){
  return key == null?$remove_1(this$static.hashCodeMap, null):$remove_2(this$static.stringMap, key);
}

function $reset_12(this$static){
  this$static.hashCodeMap = new InternalHashCodeMap(this$static);
  this$static.stringMap = new InternalStringMap(this$static);
  structureChanged(this$static);
}

function $size(this$static){
  return this$static.hashCodeMap.size_0 + this$static.stringMap.size_0;
}

defineClass(148, 279, {194:1});
var Ljava_util_AbstractHashMap_2_classLit = createForClass('java.util', 'AbstractHashMap', 148);
defineClass(280, 266, {156:1});
_.equals_0 = function equals_5(o){
  var other;
  if (o === this) {
    return true;
  }
  if (!instanceOf(o, 156)) {
    return false;
  }
  other = castTo(o, 156);
  if (other.size_1() != this.size_1()) {
    return false;
  }
  return $containsAll(this, other);
}
;
_.hashCode_0 = function hashCode_5(){
  return hashCode_9(this);
}
;
var Ljava_util_AbstractSet_2_classLit = createForClass('java.util', 'AbstractSet', 280);
function $contains(this$static, o){
  if (instanceOf(o, 66)) {
    return $containsEntry(this$static.this$01, castTo(o, 66));
  }
  return false;
}

function AbstractHashMap$EntrySet(this$0){
  this.this$01 = this$0;
}

defineClass(61, 280, {156:1}, AbstractHashMap$EntrySet);
_.contains = function contains_0(o){
  return $contains(this, o);
}
;
_.iterator = function iterator_0(){
  return new AbstractHashMap$EntrySetIterator(this.this$01);
}
;
_.size_1 = function size_1(){
  return $size(this.this$01);
}
;
var Ljava_util_AbstractHashMap$EntrySet_2_classLit = createForClass('java.util', 'AbstractHashMap/EntrySet', 61);
function $computeHasNext(this$static){
  if (this$static.current_0.hasNext_0()) {
    return true;
  }
  if (this$static.current_0 != this$static.stringMapEntries) {
    return false;
  }
  this$static.current_0 = new InternalHashCodeMap$1(this$static.this$01.hashCodeMap);
  return this$static.current_0.hasNext_0();
}

function $next(this$static){
  var rv;
  checkStructuralChange(this$static.this$01, this$static);
  checkCriticalElement(this$static.hasNext);
  rv = castTo(this$static.current_0.next_0(), 66);
  this$static.hasNext = $computeHasNext(this$static);
  return rv;
}

function AbstractHashMap$EntrySetIterator(this$0){
  this.this$01 = this$0;
  this.stringMapEntries = new InternalStringMap$1(this.this$01.stringMap);
  this.current_0 = this.stringMapEntries;
  this.hasNext = $computeHasNext(this);
  this.$modCount = this$0.$modCount;
}

defineClass(62, 1, {}, AbstractHashMap$EntrySetIterator);
_.next_0 = function next_0(){
  return $next(this);
}
;
_.hasNext_0 = function hasNext(){
  return this.hasNext;
}
;
_.hasNext = false;
var Ljava_util_AbstractHashMap$EntrySetIterator_2_classLit = createForClass('java.util', 'AbstractHashMap/EntrySetIterator', 62);
defineClass(267, 266, {173:1});
_.equals_0 = function equals_6(o){
  var elem, elem$iterator, elemOther, iterOther, other;
  if (o === this) {
    return true;
  }
  if (!instanceOf(o, 173)) {
    return false;
  }
  other = castTo(o, 173);
  if (this.size_1() != other.size_1()) {
    return false;
  }
  iterOther = other.iterator();
  for (elem$iterator = this.iterator(); elem$iterator.hasNext_0();) {
    elem = elem$iterator.next_0();
    elemOther = iterOther.next_0();
    if (!(maskUndefined(elem) === maskUndefined(elemOther) || elem != null && equals_Ljava_lang_Object__Z__devirtual$(elem, elemOther))) {
      return false;
    }
  }
  return true;
}
;
_.hashCode_0 = function hashCode_6(){
  return hashCode_10(this);
}
;
_.iterator = function iterator_1(){
  return new AbstractList$IteratorImpl(this);
}
;
var Ljava_util_AbstractList_2_classLit = createForClass('java.util', 'AbstractList', 267);
function AbstractList$IteratorImpl(this$0){
  this.this$01 = this$0;
}

defineClass(221, 1, {}, AbstractList$IteratorImpl);
_.hasNext_0 = function hasNext_0(){
  return this.i < this.this$01.size_1();
}
;
_.next_0 = function next_1(){
  checkCriticalElement(this.i < this.this$01.size_1());
  return this.this$01.get_0(this.i++);
}
;
_.i = 0;
var Ljava_util_AbstractList$IteratorImpl_2_classLit = createForClass('java.util', 'AbstractList/IteratorImpl', 221);
function AbstractMap$1(this$0){
  this.this$01 = this$0;
}

defineClass(220, 280, {156:1}, AbstractMap$1);
_.contains = function contains_1(key){
  return $containsKey(this.this$01, key);
}
;
_.iterator = function iterator_2(){
  var outerIter;
  return outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet(this.this$01)).this$01) , new AbstractMap$1$1(outerIter);
}
;
_.size_1 = function size_2(){
  return $size(this.this$01);
}
;
var Ljava_util_AbstractMap$1_2_classLit = createForClass('java.util', 'AbstractMap/1', 220);
function AbstractMap$1$1(val$outerIter){
  this.val$outerIter2 = val$outerIter;
}

defineClass(181, 1, {}, AbstractMap$1$1);
_.hasNext_0 = function hasNext_1(){
  return this.val$outerIter2.hasNext;
}
;
_.next_0 = function next_2(){
  var entry;
  entry = $next(this.val$outerIter2);
  return entry.getKey();
}
;
var Ljava_util_AbstractMap$1$1_2_classLit = createForClass('java.util', 'AbstractMap/1/1', 181);
defineClass(218, 1, $intern_62);
_.equals_0 = function equals_7(other){
  var entry;
  if (!instanceOf(other, 66)) {
    return false;
  }
  entry = castTo(other, 66);
  return equals_9(this.key, entry.getKey()) && equals_9(this.value_0, entry.getValue());
}
;
_.getKey = function getKey(){
  return this.key;
}
;
_.getValue = function getValue(){
  return this.value_0;
}
;
_.hashCode_0 = function hashCode_7(){
  return hashCode_11(this.key) ^ hashCode_11(this.value_0);
}
;
_.setValue = function setValue(value_0){
  var oldValue;
  oldValue = this.value_0;
  this.value_0 = value_0;
  return oldValue;
}
;
_.toString_0 = function toString_19(){
  return this.key + '=' + this.value_0;
}
;
var Ljava_util_AbstractMap$AbstractEntry_2_classLit = createForClass('java.util', 'AbstractMap/AbstractEntry', 218);
function AbstractMap$SimpleEntry(key, value_0){
  this.key = key;
  this.value_0 = value_0;
}

defineClass(219, 218, $intern_62, AbstractMap$SimpleEntry);
var Ljava_util_AbstractMap$SimpleEntry_2_classLit = createForClass('java.util', 'AbstractMap/SimpleEntry', 219);
defineClass(281, 1, $intern_62);
_.equals_0 = function equals_8(other){
  var entry;
  if (!instanceOf(other, 66)) {
    return false;
  }
  entry = castTo(other, 66);
  return equals_9(this.val$entry2.value[0], entry.getKey()) && equals_9($getValue(this), entry.getValue());
}
;
_.hashCode_0 = function hashCode_8(){
  return hashCode_11(this.val$entry2.value[0]) ^ hashCode_11($getValue(this));
}
;
_.toString_0 = function toString_20(){
  return this.val$entry2.value[0] + '=' + $getValue(this);
}
;
var Ljava_util_AbstractMapEntry_2_classLit = createForClass('java.util', 'AbstractMapEntry', 281);
function $add(this$static, o){
  this$static.array[this$static.array.length] = o;
  return true;
}

function $addAll_0(this$static, c){
  var cArray, len;
  cArray = $toArray(c.arrayList);
  len = cArray.length;
  if (len == 0) {
    return false;
  }
  insertTo(this$static.array, this$static.array.length, cArray);
  return true;
}

function $get_0(this$static, index_0){
  checkCriticalElementIndex(index_0, this$static.array.length);
  return this$static.array[index_0];
}

function $indexOf_2(this$static, o, index_0){
  for (; index_0 < this$static.array.length; ++index_0) {
    if (equals_9(o, this$static.array[index_0])) {
      return index_0;
    }
  }
  return -1;
}

function $remove_0(this$static, index_0){
  var previous;
  previous = (checkCriticalElementIndex(index_0, this$static.array.length) , this$static.array[index_0]);
  removeFrom(this$static.array, index_0);
  return previous;
}

function $set(this$static, index_0, o){
  var previous;
  previous = (checkCriticalElementIndex(index_0, this$static.array.length) , this$static.array[index_0]);
  this$static.array[index_0] = o;
  return previous;
}

function $toArray(this$static){
  return clone(this$static.array, this$static.array.length);
}

function $toArray_0(this$static, out){
  var i, size_0;
  size_0 = this$static.array.length;
  out.length < size_0 && (out = stampJavaTypeInfo_1(new Array(size_0), out));
  for (i = 0; i < size_0; ++i) {
    setCheck(out, i, this$static.array[i]);
  }
  out.length > size_0 && setCheck(out, size_0, null);
  return out;
}

function ArrayList(){
  this.array = initUnidimensionalArray(Ljava_lang_Object_2_classLit, $intern_10, 1, 0, 5, 1);
}

defineClass(162, 267, {3:1, 173:1}, ArrayList);
_.contains = function contains_2(o){
  return $indexOf_2(this, o, 0) != -1;
}
;
_.get_0 = function get_0(index_0){
  return $get_0(this, index_0);
}
;
_.iterator = function iterator_3(){
  return new ArrayList$1(this);
}
;
_.size_1 = function size_3(){
  return this.array.length;
}
;
var Ljava_util_ArrayList_2_classLit = createForClass('java.util', 'ArrayList', 162);
function $next_0(this$static){
  checkCriticalElement(this$static.i < this$static.this$01.array.length);
  this$static.last = this$static.i++;
  return this$static.this$01.array[this$static.last];
}

function ArrayList$1(this$0){
  this.this$01 = this$0;
}

defineClass(30, 1, {}, ArrayList$1);
_.hasNext_0 = function hasNext_2(){
  return this.i < this.this$01.array.length;
}
;
_.next_0 = function next_3(){
  return $next_0(this);
}
;
_.i = 0;
_.last = -1;
var Ljava_util_ArrayList$1_2_classLit = createForClass('java.util', 'ArrayList/1', 30);
function copyOf(original, newLength){
  checkCriticalArraySize(newLength);
  return copyPrimitiveArray(original, initUnidimensionalArray(D_classLit, $intern_11, 5, newLength, 15, 1), newLength);
}

function copyPrimitiveArray(original, copy, to){
  var copyLen, len;
  len = original.length;
  copyLen = $wnd.Math.min(to, len);
  copy_0(original, 0, copy, 0, copyLen, true);
  return copy;
}

function fill(a, toIndex){
  checkCriticalArrayBounds(toIndex, a.length);
  fill0(a, toIndex);
}

function fill0(a, toIndex){
  var i;
  for (i = 0; i < toIndex; ++i) {
    a[i] = 0;
  }
}

function hashCode_9(collection){
  var e, e$iterator, hashCode;
  hashCode = 0;
  for (e$iterator = collection.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_0();
    hashCode = hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

function hashCode_10(list){
  var e, e$iterator, hashCode;
  hashCode = 1;
  for (e$iterator = list.iterator(); e$iterator.hasNext_0();) {
    e = e$iterator.next_0();
    hashCode = 31 * hashCode + (e != null?hashCode__I__devirtual$(e):0);
    hashCode = hashCode | 0;
  }
  return hashCode;
}

function checkStructuralChange(host, iterator){
  if (iterator.$modCount != host.$modCount) {
    throw toJs(new ConcurrentModificationException);
  }
}

function structureChanged(host){
  var modCount, modCountable;
  modCountable = host;
  modCount = modCountable.$modCount | 0;
  modCountable.$modCount = modCount + 1;
}

function ConcurrentModificationException(){
  RuntimeException.call(this);
}

defineClass(247, 28, $intern_0, ConcurrentModificationException);
var Ljava_util_ConcurrentModificationException_2_classLit = createForClass('java.util', 'ConcurrentModificationException', 247);
function $equals_1(value1, value2){
  return maskUndefined(value1) === maskUndefined(value2) || value1 != null && equals_Ljava_lang_Object__Z__devirtual$(value1, value2);
}

function HashMap(){
  $reset_12(this);
}

function HashMap_0(ignored){
  checkCriticalArgument(ignored >= 0, 'Negative initial capacity');
  checkCriticalArgument(true, 'Non-positive load factor');
  $reset_12(this);
}

function HashMap_1(toBeCopied){
  $reset_12(this);
  $putAll(this, toBeCopied);
}

defineClass(22, 148, {3:1, 22:1, 194:1}, HashMap, HashMap_0, HashMap_1);
var Ljava_util_HashMap_2_classLit = createForClass('java.util', 'HashMap', 22);
function $add_0(this$static, o){
  var old;
  old = $put(this$static.map_0, o, this$static);
  return old == null;
}

function $contains_0(this$static, o){
  return $containsKey(this$static.map_0, o);
}

function HashSet(){
  this.map_0 = new HashMap;
}

function HashSet_0(c){
  this.map_0 = new HashMap_0(c.arrayList.array.length);
  $addAll(this, c);
}

defineClass(109, 280, {3:1, 109:1, 156:1}, HashSet, HashSet_0);
_.contains = function contains_3(o){
  return $contains_0(this, o);
}
;
_.iterator = function iterator_4(){
  var outerIter;
  return outerIter = new AbstractHashMap$EntrySetIterator((new AbstractHashMap$EntrySet((new AbstractMap$1(this.map_0)).this$01)).this$01) , new AbstractMap$1$1(outerIter);
}
;
_.size_1 = function size_4(){
  return $size(this.map_0);
}
;
var Ljava_util_HashSet_2_classLit = createForClass('java.util', 'HashSet', 109);
function $findEntryInChain(key, chain){
  var entry, entry$index, entry$max;
  for (entry$index = 0 , entry$max = chain.length; entry$index < entry$max; ++entry$index) {
    entry = chain[entry$index];
    if ($equals_1(key, entry.getKey())) {
      return entry;
    }
  }
  return null;
}

function $getChainOrEmpty(this$static, hashCode){
  var chain;
  chain = this$static.backingMap.get(hashCode);
  return chain == null?new Array:chain;
}

function $getEntry(this$static, key){
  var hashCode;
  return $findEntryInChain(key, $getChainOrEmpty(this$static, key == null?0:(hashCode = hashCode__I__devirtual$(key) , hashCode | 0)));
}

function $put_0(this$static, key, value_0){
  var chain, chain0, entry, hashCode, hashCode0;
  hashCode0 = key == null?0:(hashCode = hashCode__I__devirtual$(key) , hashCode | 0);
  chain0 = (chain = this$static.backingMap.get(hashCode0) , chain == null?new Array:chain);
  if (chain0.length == 0) {
    this$static.backingMap.set(hashCode0, chain0);
  }
   else {
    entry = $findEntryInChain(key, chain0);
    if (entry) {
      return entry.setValue(value_0);
    }
  }
  setCheck(chain0, chain0.length, new AbstractMap$SimpleEntry(key, value_0));
  ++this$static.size_0;
  structureChanged(this$static.host);
  return null;
}

function $remove_1(this$static, key){
  var chain, chain0, entry, hashCode, hashCode0, i;
  hashCode0 = !key?0:(hashCode = key.value_0 , hashCode | 0);
  chain0 = (chain = this$static.backingMap.get(hashCode0) , chain == null?new Array:chain);
  for (i = 0; i < chain0.length; i++) {
    entry = chain0[i];
    if ($equals_1(key, entry.getKey())) {
      if (chain0.length == 1) {
        chain0.length = 0;
        $delete(this$static.backingMap, hashCode0);
      }
       else {
        chain0.splice(i, 1);
      }
      --this$static.size_0;
      structureChanged(this$static.host);
      return entry.getValue();
    }
  }
  return null;
}

function InternalHashCodeMap(host){
  this.backingMap = newJsMap();
  this.host = host;
}

defineClass(228, 1, {}, InternalHashCodeMap);
_.iterator = function iterator_5(){
  return new InternalHashCodeMap$1(this);
}
;
_.size_0 = 0;
var Ljava_util_InternalHashCodeMap_2_classLit = createForClass('java.util', 'InternalHashCodeMap', 228);
function InternalHashCodeMap$1(this$0){
  this.this$01 = this$0;
  this.chains = this.this$01.backingMap.entries();
  this.chain = new Array;
}

defineClass(185, 1, {}, InternalHashCodeMap$1);
_.next_0 = function next_4(){
  return this.lastEntry = this.chain[this.itemIndex++] , this.lastEntry;
}
;
_.hasNext_0 = function hasNext_3(){
  var current;
  if (this.itemIndex < this.chain.length) {
    return true;
  }
  current = this.chains.next();
  if (!current.done) {
    this.chain = current.value[1];
    this.itemIndex = 0;
    return true;
  }
  return false;
}
;
_.itemIndex = 0;
_.lastEntry = null;
var Ljava_util_InternalHashCodeMap$1_2_classLit = createForClass('java.util', 'InternalHashCodeMap/1', 185);
function $delete(this$static, key){
  var fn;
  fn = this$static['delete'];
  fn.call(this$static, key);
}

function $delete_0(this$static, key){
  var fn;
  fn = this$static['delete'];
  fn.call(this$static, key);
}

function $clinit_InternalJsMapFactory(){
  $clinit_InternalJsMapFactory = emptyMethod;
  jsMapCtor = getJsMapConstructor();
}

function canHandleObjectCreateAndProto(){
  if (!Object.create || !Object.getOwnPropertyNames) {
    return false;
  }
  var protoField = '__proto__';
  var map_0 = Object.create(null);
  if (map_0[protoField] !== undefined) {
    return false;
  }
  var keys_0 = Object.getOwnPropertyNames(map_0);
  if (keys_0.length != 0) {
    return false;
  }
  map_0[protoField] = 42;
  if (map_0[protoField] !== 42) {
    return false;
  }
  if (Object.getOwnPropertyNames(map_0).length == 0) {
    return false;
  }
  return true;
}

function getJsMapConstructor(){
  function isCorrectIterationProtocol(){
    try {
      return (new Map).entries().next().done;
    }
     catch (e) {
      return false;
    }
  }

  if (typeof Map === 'function' && Map.prototype.entries && isCorrectIterationProtocol()) {
    return Map;
  }
   else {
    return getJsMapPolyFill();
  }
}

function getJsMapPolyFill(){
  function Stringmap(){
    this.obj = this.createObject();
  }

  ;
  Stringmap.prototype.createObject = function(key){
    return Object.create(null);
  }
  ;
  Stringmap.prototype.get = function(key){
    return this.obj[key];
  }
  ;
  Stringmap.prototype.set = function(key, value_0){
    this.obj[key] = value_0;
  }
  ;
  Stringmap.prototype['delete'] = function(key){
    delete this.obj[key];
  }
  ;
  Stringmap.prototype.keys = function(){
    return Object.getOwnPropertyNames(this.obj);
  }
  ;
  Stringmap.prototype.entries = function(){
    var keys_0 = this.keys();
    var map_0 = this;
    var nextIndex = 0;
    return {next:function(){
      if (nextIndex >= keys_0.length)
        return {done:true};
      var key = keys_0[nextIndex++];
      return {value:[key, map_0.get(key)], done:false};
    }
    };
  }
  ;
  if (!canHandleObjectCreateAndProto()) {
    Stringmap.prototype.createObject = function(){
      return {};
    }
    ;
    Stringmap.prototype.get = function(key){
      return this.obj[':' + key];
    }
    ;
    Stringmap.prototype.set = function(key, value_0){
      this.obj[':' + key] = value_0;
    }
    ;
    Stringmap.prototype['delete'] = function(key){
      delete this.obj[':' + key];
    }
    ;
    Stringmap.prototype.keys = function(){
      var result = [];
      for (var key in this.obj) {
        key.charCodeAt(0) == 58 && result.push(key.substring(1));
      }
      return result;
    }
    ;
  }
  return Stringmap;
}

function newJsMap(){
  $clinit_InternalJsMapFactory();
  return new jsMapCtor;
}

var jsMapCtor;
function $contains_1(this$static, key){
  return !(this$static.backingMap.get(key) === undefined);
}

function $get_1(this$static, key){
  return this$static.backingMap.get(key);
}

function $put_1(this$static, key, value_0){
  var oldValue;
  oldValue = this$static.backingMap.get(key);
  this$static.backingMap.set(key, value_0 === undefined?null:value_0);
  if (oldValue === undefined) {
    ++this$static.size_0;
    structureChanged(this$static.host);
  }
   else {
    ++this$static.valueMod;
  }
  return oldValue;
}

function $remove_2(this$static, key){
  var value_0;
  value_0 = this$static.backingMap.get(key);
  if (value_0 === undefined) {
    ++this$static.valueMod;
  }
   else {
    $delete_0(this$static.backingMap, key);
    --this$static.size_0;
    structureChanged(this$static.host);
  }
  return value_0;
}

function InternalStringMap(host){
  this.backingMap = newJsMap();
  this.host = host;
}

defineClass(224, 1, {}, InternalStringMap);
_.iterator = function iterator_6(){
  return new InternalStringMap$1(this);
}
;
_.size_0 = 0;
_.valueMod = 0;
var Ljava_util_InternalStringMap_2_classLit = createForClass('java.util', 'InternalStringMap', 224);
function InternalStringMap$1(this$0){
  this.this$01 = this$0;
  this.entries_0 = this.this$01.backingMap.entries();
  this.current_0 = this.entries_0.next();
}

defineClass(183, 1, {}, InternalStringMap$1);
_.next_0 = function next_5(){
  return this.last = this.current_0 , this.current_0 = this.entries_0.next() , new InternalStringMap$2(this.this$01, this.last, this.this$01.valueMod);
}
;
_.hasNext_0 = function hasNext_4(){
  return !this.current_0.done;
}
;
var Ljava_util_InternalStringMap$1_2_classLit = createForClass('java.util', 'InternalStringMap/1', 183);
function $getValue(this$static){
  if (this$static.this$01.valueMod != this$static.val$lastValueMod3) {
    return $get_1(this$static.this$01, this$static.val$entry2.value[0]);
  }
  return this$static.val$entry2.value[1];
}

function InternalStringMap$2(this$0, val$entry, val$lastValueMod){
  this.this$01 = this$0;
  this.val$entry2 = val$entry;
  this.val$lastValueMod3 = val$lastValueMod;
}

defineClass(225, 281, $intern_62, InternalStringMap$2);
_.getKey = function getKey_0(){
  return this.val$entry2.value[0];
}
;
_.getValue = function getValue_0(){
  return $getValue(this);
}
;
_.setValue = function setValue_0(object){
  return $put_1(this.this$01, this.val$entry2.value[0], object);
}
;
_.val$lastValueMod3 = 0;
var Ljava_util_InternalStringMap$2_2_classLit = createForClass('java.util', 'InternalStringMap/2', 225);
function NoSuchElementException(){
  RuntimeException.call(this);
}

defineClass(153, 28, {3:1, 13:1, 19:1, 153:1}, NoSuchElementException);
var Ljava_util_NoSuchElementException_2_classLit = createForClass('java.util', 'NoSuchElementException', 153);
function equals_9(a, b){
  return maskUndefined(a) === maskUndefined(b) || a != null && equals_Ljava_lang_Object__Z__devirtual$(a, b);
}

function hashCode_11(o){
  return o != null?hashCode__I__devirtual$(o):0;
}

function $clinit_Random(){
  $clinit_Random = emptyMethod;
  var i, i0, twoToTheXMinus24Tmp, twoToTheXMinus48Tmp;
  twoToTheXMinus24 = initUnidimensionalArray(D_classLit, $intern_11, 5, 25, 15, 1);
  twoToTheXMinus48 = initUnidimensionalArray(D_classLit, $intern_11, 5, 33, 15, 1);
  twoToTheXMinus48Tmp = 1.52587890625E-5;
  for (i0 = 32; i0 >= 0; i0--) {
    twoToTheXMinus48[i0] = twoToTheXMinus48Tmp;
    twoToTheXMinus48Tmp *= 0.5;
  }
  twoToTheXMinus24Tmp = 1;
  for (i = 24; i >= 0; i--) {
    twoToTheXMinus24[i] = twoToTheXMinus24Tmp;
    twoToTheXMinus24Tmp *= 0.5;
  }
}

function $nextDouble(this$static){
  return $nextInternal(this$static, 26) * 1.4901161193847656E-8 + $nextInternal(this$static, 27) * 1.1102230246251565E-16;
}

function $nextInternal(this$static, bits){
  var carry, dval, h, hi, l, lo;
  hi = this$static.seedhi * $intern_63 + this$static.seedlo * 1502;
  lo = this$static.seedlo * $intern_63 + 11;
  carry = $wnd.Math.floor(lo * 5.9604644775390625E-8);
  hi += carry;
  lo -= carry * 16777216;
  hi %= 16777216;
  this$static.seedhi = hi;
  this$static.seedlo = lo;
  if (bits <= 24) {
    return $wnd.Math.floor(this$static.seedhi * twoToTheXMinus24[bits]);
  }
   else {
    h = this$static.seedhi * (1 << bits - 24);
    l = $wnd.Math.floor(this$static.seedlo * twoToTheXMinus48[bits]);
    dval = h + l;
    dval >= 2147483648 && (dval -= 4294967296);
    return dval;
  }
}

function Random(){
  $clinit_Random();
  this.seedhi = 1502;
  this.seedlo = $intern_63;
}

defineClass(198, 1, {}, Random);
_.seedhi = 0;
_.seedlo = 0;
var twoToTheXMinus24, twoToTheXMinus48;
var Ljava_util_Random_2_classLit = createForClass('java.util', 'Random', 198);
function $add_1(this$static, newElement){
  !this$static.builder?(this$static.builder = new StringBuilder_0(this$static.prefix)):$append_2(this$static.builder, this$static.delimiter);
  $append_1(this$static.builder, newElement);
  return this$static;
}

function StringJoiner(prefix, suffix){
  this.delimiter = ', ';
  this.prefix = prefix;
  this.suffix = suffix;
  this.emptyValue = this.prefix + ('' + this.suffix);
}

defineClass(179, 1, {}, StringJoiner);
_.toString_0 = function toString_21(){
  return !this.builder?this.emptyValue:this.suffix.length == 0?this.builder.string:this.builder.string + ('' + this.suffix);
}
;
var Ljava_util_StringJoiner_2_classLit = createForClass('java.util', 'StringJoiner', 179);
function $add_2(this$static, o){
  return $add(this$static.arrayList, o);
}

function $addElement(this$static, o){
  $add(this$static.arrayList, o);
}

function $elementAt(this$static, index_0){
  return checkArrayElementIndex(index_0, this$static.arrayList.array.length) , $get_0(this$static.arrayList, index_0);
}

function $firstElement(this$static){
  checkCriticalElement(this$static.arrayList.array.length != 0);
  return checkArrayElementIndex(0, this$static.arrayList.array.length) , $get_0(this$static.arrayList, 0);
}

function $get_2(this$static, index_0){
  checkArrayElementIndex(index_0, this$static.arrayList.array.length);
  return $get_0(this$static.arrayList, index_0);
}

function $lastElement(this$static){
  checkCriticalElement(this$static.arrayList.array.length != 0);
  return $get_2(this$static, this$static.arrayList.array.length - 1);
}

function $remove_3(this$static, index_0){
  checkArrayElementIndex(index_0, this$static.arrayList.array.length);
  return $remove_0(this$static.arrayList, index_0);
}

function $toArray_1(this$static, a){
  return $toArray_0(this$static.arrayList, a);
}

function Vector(){
  this.arrayList = new ArrayList;
}

function Vector_0(c){
  this.arrayList = new ArrayList;
  $addAll_0(this.arrayList, c);
}

function checkArrayElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new ArrayIndexOutOfBoundsException);
  }
}

defineClass(17, 267, {3:1, 173:1, 17:1}, Vector, Vector_0);
_.contains = function contains_4(elem){
  return $indexOf_2(this.arrayList, elem, 0) != -1;
}
;
_.get_0 = function get_1(index_0){
  return $get_2(this, index_0);
}
;
_.iterator = function iterator_7(){
  return new ArrayList$1(this.arrayList);
}
;
_.size_1 = function size_5(){
  return this.arrayList.array.length;
}
;
_.toString_0 = function toString_22(){
  return $toString_0(this.arrayList);
}
;
var Ljava_util_Vector_2_classLit = createForClass('java.util', 'Vector', 17);
function clone(array, toIndex){
  var result;
  result = array.slice(0, toIndex);
  return stampJavaTypeInfo_0(result, array);
}

function copy_0(src_0, srcOfs, dest, destOfs, len, overwrite){
  var batchEnd, batchStart, destArray, end, spliceArgs;
  if (maskUndefined(src_0) === maskUndefined(dest)) {
    src_0 = src_0.slice(srcOfs, srcOfs + len);
    srcOfs = 0;
  }
  destArray = dest;
  for (batchStart = srcOfs , end = srcOfs + len; batchStart < end;) {
    batchEnd = $wnd.Math.min(batchStart + $intern_47, end);
    len = batchEnd - batchStart;
    spliceArgs = src_0.slice(batchStart, batchEnd);
    spliceArgs.splice(0, 0, destOfs, overwrite?len:0);
    Array.prototype.splice.apply(destArray, spliceArgs);
    batchStart = batchEnd;
    destOfs += len;
  }
}

function insertTo(array, index_0, values){
  copy_0(values, 0, array, index_0, values.length, false);
}

function removeFrom(array, index_0){
  array.splice(index_0, 1);
}

defineClass(303, 1, {});
function stampJavaTypeInfo_1(array, referenceType){
  return stampJavaTypeInfo_0(array, referenceType);
}

function checkCriticalArgument(expression, errorMessage){
  if (!expression) {
    throw toJs(new IllegalArgumentException_0(errorMessage));
  }
}

function checkCriticalArrayBounds(end, length_0){
  if (0 > end) {
    throw toJs(new IllegalArgumentException_0('fromIndex: 0 > toIndex: ' + end));
  }
  if (end > length_0) {
    throw toJs(new ArrayIndexOutOfBoundsException_0('fromIndex: 0, toIndex: ' + end + ', length: ' + length_0));
  }
}

function checkCriticalArraySize(size_0){
  if (size_0 < 0) {
    throw toJs(new NegativeArraySizeException('Negative array size: ' + size_0));
  }
}

function checkCriticalArrayType(expression){
  if (!expression) {
    throw toJs(new ArrayStoreException);
  }
}

function checkCriticalArrayType_0(expression, errorMessage){
  if (!expression) {
    throw toJs(new ArrayStoreException_0(errorMessage));
  }
}

function checkCriticalElement(expression){
  if (!expression) {
    throw toJs(new NoSuchElementException);
  }
}

function checkCriticalElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new IndexOutOfBoundsException_0('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalNotNull(reference){
  if (reference == null) {
    throw toJs(new NullPointerException);
  }
  return reference;
}

function checkCriticalNotNull_0(reference, errorMessage){
  if (reference == null) {
    throw toJs(new NullPointerException_0(errorMessage));
  }
}

function checkCriticalState(expression){
  if (!expression) {
    throw toJs(new IllegalStateException("Can't overwrite cause"));
  }
}

function checkCriticalStringElementIndex(index_0, size_0){
  if (index_0 < 0 || index_0 >= size_0) {
    throw toJs(new StringIndexOutOfBoundsException('Index: ' + index_0 + ', Size: ' + size_0));
  }
}

function checkCriticalType(expression){
  if (!expression) {
    throw toJs(new ClassCastException);
  }
}

function setPropertySafe(map_0, key, value_0){
  try {
    map_0[key] = value_0;
  }
   catch (ignored) {
  }
}

defineClass(300, 1, {});
function getHashCode(o){
  return o.$H || (o.$H = ++nextHashId);
}

var nextHashId = 0;
function $clinit_StringHashCache(){
  $clinit_StringHashCache = emptyMethod;
  back_0 = new Object_0;
  front = new Object_0;
}

function compute(str){
  var hashCode, i, n, nBatch;
  hashCode = 0;
  n = str.length;
  nBatch = n - 4;
  i = 0;
  while (i < nBatch) {
    hashCode = (checkCriticalStringElementIndex(i + 3, str.length) , str.charCodeAt(i + 3) + (checkCriticalStringElementIndex(i + 2, str.length) , 31 * (str.charCodeAt(i + 2) + (checkCriticalStringElementIndex(i + 1, str.length) , 31 * (str.charCodeAt(i + 1) + (checkCriticalStringElementIndex(i, str.length) , 31 * (str.charCodeAt(i) + 31 * hashCode)))))));
    hashCode = hashCode | 0;
    i += 4;
  }
  while (i < n) {
    hashCode = hashCode * 31 + $charAt(str, i++);
  }
  hashCode = hashCode | 0;
  return hashCode;
}

function getHashCode_0(str){
  $clinit_StringHashCache();
  var hashCode, key, result;
  key = ':' + str;
  result = front[key];
  if (result != null) {
    return round_int((checkCriticalNotNull(result) , result));
  }
  result = back_0[key];
  hashCode = result == null?compute(str):round_int((checkCriticalNotNull(result) , result));
  increment();
  front[key] = hashCode;
  return hashCode;
}

function increment(){
  if (count_0 == 256) {
    back_0 = front;
    front = new Object_0;
    count_0 = 0;
  }
  ++count_0;
}

var back_0, count_0 = 0, front;
var D_classLit = createForPrimitive('double', 'D');
var Z_classLit = createForPrimitive('boolean', 'Z');
var I_classLit = createForPrimitive('int', 'I');
var J_classLit = createForPrimitive('long', 'J');
var $entry = ($clinit_Impl() , entry_0);
var gwtOnLoad = gwtOnLoad = gwtOnLoad_0;
addInitFunctions(init);
setGwtProperty('permProps', [[['locale', 'default'], ['user.agent', 'safari']]]);

gwtOnLoad(null,$moduleName,$moduleBase,0);
})();
